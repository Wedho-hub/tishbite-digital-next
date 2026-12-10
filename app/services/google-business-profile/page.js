import { getServiceBySlug, buildServiceJsonLd } from "@/lib/services";
import { getRelevantProjects, getRelatedBlogPosts } from "@/lib/serviceProjects";
import ServicePageTemplate from "@/components/ServicePageTemplate";

const SLUG = "google-business-profile";
const service = getServiceBySlug(SLUG);
const url = `https://www.tishbitedigital.co.za/services/${SLUG}`;

export const metadata = {
  title: service.metaTitle,
  description: service.metaDescription,
  keywords: [service.primaryKeyword, ...service.secondaryKeywords],
  alternates: { canonical: url },
  openGraph: {
    title: service.metaTitle,
    description: service.metaDescription,
    url,
    images: [{ url: "https://www.tishbitedigital.co.za/assets/tishbiteHero.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: service.metaTitle,
    description: service.metaDescription,
  },
};

export default async function GoogleBusinessProfileServicePage() {
  const [relevantProjects, relatedPosts] = await Promise.all([
    getRelevantProjects(service.projectMatchers),
    getRelatedBlogPosts(service.relatedBlogSlugs),
  ]);
  const { projectMatchers, ...clientService } = service;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildServiceJsonLd(service)) }}
      />
      <ServicePageTemplate service={clientService} relevantProjects={relevantProjects} relatedPosts={relatedPosts} />
    </>
  );
}
