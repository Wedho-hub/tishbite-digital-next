import connectDB from "@/lib/db";
import Laptop from "@/models/Laptop";
import { requireAdmin } from "@/lib/auth";
import { resolveUploadedImageData } from "@/lib/uploadImage";
import { pingIndexNow } from "@/lib/indexNow";

const pickLaptopPayload = (body = {}) => {
  const payload = {
    title: body.title,
    condition: body.condition,
    specs: body.specs,
  };
  if (body.category) payload.category = body.category;
  if (body.status !== undefined) payload.status = body.status;
  return payload;
};

const parsePrice = (value) => {
  const str = String(value ?? "").trim();
  if (str === "") return NaN;
  return Number(str);
};

export async function GET(request) {
  await connectDB();
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  const [total, laptops] = await Promise.all([
    Laptop.countDocuments(),
    Laptop.find()
      .select("title category condition specs price images imagePublicIds status createdAt updatedAt")
      .sort({ status: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
  ]);

  return Response.json(
    {
      data: laptops,
      page,
      totalPages: Math.ceil(total / limit),
      total,
    },
    // No-store: this route's only real consumer is the admin list page, where
    // a stale cached read (CDN or browser) could show a laptop as "available"
    // after it was just marked sold and re-edited from that stale row.
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request) {
  const { admin, error } = await requireAdmin();
  if (!admin) return error;

  await connectDB();
  const contentType = request.headers.get("content-type") || "";
  let body = {};
  let imageFiles = [];

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    imageFiles = formData.getAll("images").filter((v) => v instanceof File && v.size > 0).slice(0, 4);
    for (const [key, value] of formData.entries()) {
      if (key !== "images") body[key] = value;
    }
  } else {
    body = await request.json();
  }

  const data = pickLaptopPayload(body);
  if (!data.title || !String(data.title).trim()) {
    return Response.json({ message: "Title is required." }, { status: 400 });
  }

  const price = parsePrice(body.price);
  if (!Number.isFinite(price) || price < 0) {
    return Response.json({ message: "A valid price is required." }, { status: 400 });
  }
  data.price = price;

  if (imageFiles.length) {
    const uploaded = await Promise.all(
      imageFiles.map((file) => resolveUploadedImageData(file, "tishbite-digital/laptops"))
    );
    data.images = uploaded.map((u) => u?.image).filter(Boolean);
    data.imagePublicIds = uploaded.map((u) => u?.imagePublicId).filter(Boolean);
  }

  let laptop;
  try {
    laptop = await Laptop.create(data);
  } catch (err) {
    if (err.name === "ValidationError") {
      return Response.json({ message: err.message }, { status: 400 });
    }
    throw err;
  }

  await pingIndexNow("/store");
  return Response.json(laptop, { status: 201 });
}
