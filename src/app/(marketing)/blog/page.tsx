/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";
import { PostCard } from "@/features/blog/PostCard";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { getPrisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Blog | sureCova",
  description:
    "Insights on cross-border care, chronic-condition management, and building a global practice — from the sureCova team.",
};

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const prisma = getPrisma();
  const dbPosts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: { author: true },
  });

  const posts = dbPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || "",
    category: "Article", // Or add category to Prisma schema later
    author: { 
      name: p.author?.name || "sureCova Team", 
      role: "Contributor", 
      avatar: "/doc2.jpg" // Fallback avatar since User doesn't have one yet
    },
    date: p.createdAt.toISOString(),
    readTime: "5 min read",
    cover: p.coverImage || "/doc1.jpg",
    content: [],
  }));

  const [featured, ...rest] = posts;

  return (
    <main className="bg-white">
      {/* Header band */}
      <section className="bg-brand-950 px-4 pb-16 pt-28 text-white sm:pt-32">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-brand-400" />
              <span className="text-[13px] font-semibold uppercase tracking-[0.18em] text-brand-300">
                The sureCova Blog
              </span>
            </div>
            <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
              Care without borders,{" "}
              <span className="font-accent text-[1.1em] font-semibold text-brand-400">
                written down.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-brand-100/75">
              Ideas on the two-doctor model, chronic-condition management, and
              building a global practice.
            </p>
          </div>
        </Container>
      </section>

      <section className="px-4 py-14 sm:py-16">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            {featured ? (
              <>
                {/* Featured */}
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group grid overflow-hidden rounded-[1.75rem] border border-brand-100 bg-white transition-all duration-300 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5 lg:grid-cols-2"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-auto">
                    <Image
                      src={featured.cover}
                      alt={featured.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      priority
                    />
                  </div>
                  <div className="flex flex-col justify-center p-7 sm:p-10">
                    <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700">
                      Featured · {featured.category}
                    </span>
                    <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-brand-950 sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-brand-950/60">
                      {featured.excerpt}
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <img
                        src={featured.author.avatar}
                        alt=""
                        className="h-9 w-9 rounded-full object-cover"
                      />
                      <div className="text-xs">
                        <p className="font-semibold text-brand-950">{featured.author.name}</p>
                        <p className="text-brand-950/50">
                          {new Date(featured.date).toLocaleDateString()} · {featured.readTime}
                        </p>
                      </div>
                      <span className="ml-auto flex items-center gap-1 text-sm font-semibold text-brand-600">
                        Read
                        <HugeiconsIcon
                          icon={ArrowRight01Icon}
                          size={16}
                          strokeWidth={2.2}
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>

                {/* Grid */}
                <Stagger
                  className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                  stagger={0.08}
                >
                  {rest.map((p) => (
                    <StaggerItem key={p.slug}>
                      <PostCard post={p} />
                    </StaggerItem>
                  ))}
                </Stagger>
              </>
            ) : (
              <div className="text-center py-20 text-brand-950/50">No published blog posts yet.</div>
            )}
          </div>
        </Container>
      </section>
    </main>
  );
}
