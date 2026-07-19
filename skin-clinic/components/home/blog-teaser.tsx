import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { BlogCard } from "@/components/blog/blog-card";
import { BLOG_POSTS } from "@/data/blog";

export function BlogTeaser() {
  return (
    <section className="py-24 sm:py-28 bg-[var(--color-bg-light)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeader eyebrow="Health Tips" title="From the dermatologist's desk" align="left" className="mx-0" />
          <Button href="/blog" variant="outline" icon={ArrowUpRight} className="shrink-0">
            Visit the Blog
          </Button>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
