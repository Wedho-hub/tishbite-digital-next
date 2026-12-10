// Server-only helpers for the /services/<slug> pages — resolves each
// service's `projectMatchers`/`relatedBlogSlugs` (from lib/services.js)
// against the live database, so a service page only ever shows a real,
// current project or post, never a hardcoded placeholder. Kept separate
// from lib/services.js (which the client-side ServicePageTemplate also
// imports) so mongoose/DB code never ends up in a client bundle.

import connectDB from "@/lib/db";
import Project from "@/models/Project";
import BlogPost from "@/models/BlogPost";

export async function getRelevantProjects(projectMatchers = []) {
  if (projectMatchers.length === 0) return [];
  try {
    await connectDB();
    const projects = await Project.find().select("title image link").lean();
    return projects
      .filter((p) => projectMatchers.some((re) => re.test(p.title)))
      .map((p) => ({ _id: String(p._id), title: p.title, image: p.image, link: p.link }));
  } catch {
    return [];
  }
}

export async function getRelatedBlogPosts(slugs = []) {
  if (slugs.length === 0) return [];
  try {
    await connectDB();
    const posts = await BlogPost.find({ slug: { $in: slugs } }).select("title slug").lean();
    return posts.map((p) => ({ title: p.title, slug: p.slug }));
  } catch {
    return [];
  }
}
