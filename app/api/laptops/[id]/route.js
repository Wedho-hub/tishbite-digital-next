import connectDB from "@/lib/db";
import Laptop from "@/models/Laptop";
import { requireAdmin } from "@/lib/auth";
import { resolveUploadedImageData, deleteStoredImage } from "@/lib/uploadImage";
import { pingIndexNow } from "@/lib/indexNow";

const pickLaptopPayload = (body = {}) => {
  const payload = {};
  if (body.title !== undefined) payload.title = body.title;
  if (body.category) payload.category = body.category;
  if (body.condition !== undefined) payload.condition = body.condition;
  if (body.specs !== undefined) payload.specs = body.specs;
  if (body.status !== undefined) payload.status = body.status;
  return payload;
};

const parsePrice = (value) => {
  const str = String(value ?? "").trim();
  if (str === "") return NaN;
  return Number(str);
};

export async function GET(request, { params }) {
  await connectDB();
  const { id } = await params;
  const laptop = await Laptop.findById(id).lean();
  if (!laptop) return Response.json({ message: "Gadget not found" }, { status: 404 });

  return Response.json(laptop, {
    headers: { "Cache-Control": "public, max-age=60, s-maxage=120" },
  });
}

export async function PUT(request, { params }) {
  const { admin, error } = await requireAdmin();
  if (!admin) return error;

  await connectDB();
  const { id } = await params;
  const existingLaptop = await Laptop.findById(id);
  if (!existingLaptop) return Response.json({ message: "Gadget not found" }, { status: 404 });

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

  if (body.price !== undefined) {
    const price = parsePrice(body.price);
    if (!Number.isFinite(price) || price < 0) {
      return Response.json({ message: "A valid price is required." }, { status: 400 });
    }
    data.price = price;
  }

  if (imageFiles.length) {
    const uploaded = await Promise.all(
      imageFiles.map((file) => resolveUploadedImageData(file, "tishbite-digital/laptops"))
    );
    data.images = uploaded.map((u) => u?.image).filter(Boolean);
    data.imagePublicIds = uploaded.map((u) => u?.imagePublicId).filter(Boolean);
  }

  let laptop;
  try {
    laptop = await Laptop.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  } catch (err) {
    if (err.name === "ValidationError") {
      return Response.json({ message: err.message }, { status: 400 });
    }
    throw err;
  }

  if (imageFiles.length) {
    const oldImages = existingLaptop.images || [];
    const oldImagePublicIds = existingLaptop.imagePublicIds || [];
    await Promise.all(
      oldImages.map((image, i) => deleteStoredImage({ image, imagePublicId: oldImagePublicIds[i] }))
    );
  }

  await pingIndexNow("/store");
  return Response.json(laptop);
}

export async function DELETE(request, { params }) {
  const { admin, error } = await requireAdmin();
  if (!admin) return error;

  await connectDB();
  const { id } = await params;
  const laptop = await Laptop.findByIdAndDelete(id);
  if (!laptop) return Response.json({ message: "Gadget not found" }, { status: 404 });

  const images = laptop.images || [];
  const imagePublicIds = laptop.imagePublicIds || [];
  await Promise.all(
    images.map((image, i) => deleteStoredImage({ image, imagePublicId: imagePublicIds[i] }))
  );

  await pingIndexNow("/store");
  return Response.json({ message: "Gadget deleted" });
}
