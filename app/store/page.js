import StorePageContent from "@/components/StorePageContent";
import connectDB from "@/lib/db";
import Laptop from "@/models/Laptop";

export const revalidate = 300;

async function getLaptops() {
  try {
    await connectDB();
    const laptops = await Laptop.find()
      .select("title condition specs price images status createdAt")
      .sort({ status: 1, createdAt: -1 })
      .lean();
    return laptops.map((laptop) => ({
      ...laptop,
      _id: String(laptop._id),
      createdAt: laptop.createdAt?.toISOString?.() || laptop.createdAt,
    }));
  } catch {
    return [];
  }
}

export const metadata = {
  title: "Tech Gadgets for Sale",
  description:
    "Browse tech gadgets for sale from Tishbite Digital in Cape Town, South Africa. See photos, specs and prices, then message us on WhatsApp to check availability and buy.",
  alternates: { canonical: "https://www.tishbitedigital.co.za/store" },
};

export default async function StorePage() {
  const laptops = await getLaptops();

  return <StorePageContent initialLaptops={laptops} />;
}
