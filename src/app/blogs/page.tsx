import type { Metadata } from "next";
import BlogCatalog from "@/components/BlogCatalog";

export const metadata: Metadata = {
  title: "Blogs",
  description: "Process notes, experiments, tools, and field reports from Roman Labs.",
};

export default function BlogsPage() {
  return <BlogCatalog />;
}
