import connectDB from "@/lib/db";
import Laptop from "@/models/Laptop";
import { requireAdmin } from "@/lib/auth";
import { resolveUploadedImageData, deleteStoredImage } from "@/lib/uploadImage";
import { pingIndexNow } from "@/lib/indexNow";

export async function GET(request, { params }) {
  await connectDB();
  const { id } = await params;
  const laptop = await Laptop.findById(id).lean();
  if (!laptop) return Response.json({ message: "Laptop not found" }, { status: 404 });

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
  if (!existingLaptop) return Response.json({ message: "Laptop not found" }, { status: 404 });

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

  const laptop = await Laptop.findByIdAndUpdate(id, data, { new: true });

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
  if (!laptop) return Response.json({ message: "Laptop not found" }, { status: 404 });

  const images = laptop.images || [];
  const imagePublicIds = laptop.imagePublicIds || [];
  await Promise.all(
    images.map((image, i) => deleteStoredImage({ image, imagePublicId: imagePublicIds[i] }))
  );

  await pingIndexNow("/store");
  return Response.json({ message: "Laptop deleted" });
}
