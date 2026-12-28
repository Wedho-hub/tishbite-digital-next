import { notFound } from "next/navigation";
import ServiceDetailContent from "@/components/ServiceDetailContent";
import { PRODUCTS, getProductBySlug } from "@/lib/products";
import { getPrimaryServiceForProduct } from "@/lib/services";
import { getZarPerUsd } from "@/lib/currency";

const BASE_URL = "https://www.tishbitedigital.co.za";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Service Not Found" };

  const canonical = `${BASE_URL}/services/${getPrimaryServiceForProduct(slug)?.slug ?? slug}`;

  return {
    title: `${product.title} — Tishbite Digital`,
    description: product.shortDescription,
    alternates: { canonical },
    openGraph: {
      title: product.title,
      description: product.shortDescription,
      url: canonical,
      images: [{ url: `${BASE_URL}/assets/tishbiteHero.png` }],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const rate = await getZarPerUsd();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: product.title,
    description: product.shortDescription,
    url: `${BASE_URL}/services/${slug}`,
    provider: { "@id": `${BASE_URL}/#organization` },
    areaServed: [
      { "@type": "Country", name: "South Africa" },
      { "@type": "Place", name: "Worldwide" },
    ],
    ...(product.numericPrice
      ? {
          offers: {
            "@type": "Offer",
            price: product.numericPrice,
            priceCurrency: "ZAR",
            url: `${BASE_URL}/services/${slug}`,
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ServiceDetailContent product={product} rate={rate} />
    </>
  );
}
