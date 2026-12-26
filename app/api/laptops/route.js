import connectDB from "@/lib/db";
import Laptop from "@/models/Laptop";
import { requireAdmin } from "@/lib/auth";
import { resolveUploadedImageData } from "@/lib/uploadImage";
import { pingIndexNow } from "@/lib/indexNow";

export async function GET(request) {
  await connectDB();
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;

  const [total, laptops] = await Promise.all([
    Laptop.countDocuments(),
    Laptop.find()
      .select("title condition specs price images imagePublicIds status createdAt updatedAt")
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
    { headers: { "Cache-Control": "public, max-age=180, s-maxage=300, stale-while-revalidate=300" } }
  );
}

export async function POST(request) {
  const { admin, error } = await requireAdmin();
  if (!admin) return error;

  await connectDB();
  const contentType = request.headers.get("content-type") || "";
  let data = {};
  let imageFiles = [];

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    imageFiles = formData.getAll("images").filter((v) => v instanceof File && v.size > 0).slice(0, 4);
    for (const [key, value] of formData.entries()) {
      if (key !== "images") data[key] = value;
    }
  } else {
    data = await request.json();
  }

  if (data.price !== undefined) {
    data.price = Number(data.price);
    if (!Number.isFinite(data.price) || data.price < 0) {
      return Response.json({ message: "A valid price is required." }, { status: 400 });
    }
  }

  if (imageFiles.length) {
    const uploaded = await Promise.all(
      imageFiles.map((file) => resolveUploadedImageData(file, "tishbite-digital/laptops"))
    );
    data.images = uploaded.map((u) => u?.image).filter(Boolean);
    data.imagePublicIds = uploaded.map((u) => u?.imagePublicId).filter(Boolean);
  }

  const laptop = await Laptop.create(data);

  await pingIndexNow("/store");
  return Response.json(laptop, { status: 201 });
}
