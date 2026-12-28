import connectDB from "@/lib/db";
import BlogPost from "@/models/BlogPost";
import { slugify } from "@/lib/blog";
import { SERVICES, getPrimaryServiceForProduct } from "@/lib/services";
import { PRODUCTS } from "@/lib/products";

const BASE_URL = "https://www.tishbitedigital.co.za";

// Without this, Next.js statically generates the sitemap once at build
// time and freezes it until the next deploy. A sitemap is low-traffic
// (crawled occasionally, not on every pageview) so there's no real cost
// to always rendering it fresh against the current DB state.
export const dynamic = "force-dynamic";

const STATIC_ENTRIES = [
  {
    url: `${BASE_URL}/`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1.0,
  },
  {
    url: `${BASE_URL}/services`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  },
  ...SERVICES.map((s) => ({
    url: `${BASE_URL}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.85,
  })),
  {
    url: `${BASE_URL}/pricing`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/about`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/projects`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  },
  {
    url: `${BASE_URL}/store`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.6,
  },
  {
    url: `${BASE_URL}/how-we-work`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/blog`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  },
  {
    url: `${BASE_URL}/contact`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  },
  {
    url: `${BASE_URL}/onboarding`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.5,
  },
  {
    url: `${BASE_URL}/privacy-policy`,
    lastModified: new Date(),
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: `${BASE_URL}/terms`,
    lastModified: new Date(),
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

// Products covered by a service page point their canonical there, so only
// the service page is listed.
const SERVICE_ENTRIES = PRODUCTS.filter((p) => !getPrimaryServiceForProduct(p.slug)).map((p) => ({
  url: `${BASE_URL}/services/${p.slug}`,
  lastModified: new Date(),
  changeFrequency: "monthly",
  priority: 0.7,
}));

export default async function sitemap() {
  let blogEntries = [];
  let categoryEntries = [];

  try {
    await connectDB();
    const posts = await BlogPost.find().select("slug category _id updatedAt createdAt").lean();
    blogEntries = posts
      .filter((post) => post.slug)
      .map((post) => ({
        url: `${BASE_URL}/blog/${post.slug}`,
        lastModified: post.updatedAt || post.createdAt || new Date(),
        changeFrequency: "monthly",
        priority: 0.6,
      }));

    const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))];
    categoryEntries = categories.map((category) => ({
      url: `${BASE_URL}/blog/category/${slugify(category)}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.5,
    }));
  } catch {
    // DB unavailable at build/request time — sitemap still serves static pages
  }

  return [...STATIC_ENTRIES, ...SERVICE_ENTRIES, ...blogEntries, ...categoryEntries];
}
