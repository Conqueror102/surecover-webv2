/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";
import { PostCard } from "@/features/blog/PostCard";
import { getPrisma } from "@/lib/prisma";
import { ShareButtons } from "@/features/blog/ShareButtons";

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prisma = getPrisma();
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  
  if (!post || !post.published) return { title: "Article not found | sureCova" };
  
  const ogImage = post.coverImage || "/og-image.png";
  
  return { 
    title: post.seoTitle || `${post.title} | sureCova Blog`, 
    description: post.seoDescription || post.excerpt || "",
    openGraph: {
      title: post.seoTitle || `${post.title} | sureCova Blog`,
      description: post.seoDescription || post.excerpt || "",
      images: [
        {
          url: ogImage,
          alt: post.title,
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle || `${post.title} | sureCova Blog`,
      description: post.seoDescription || post.excerpt || "",
      images: [ogImage],
    }
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prisma = getPrisma();
  
  const post = await prisma.blogPost.findUnique({ 
    where: { slug },
    include: { author: true }
  });
  
  if (!post || !post.published) notFound();

  // Get related posts (just the newest 3 other posts)
  const relatedPosts = await prisma.blogPost.findMany({
    where: { published: true, id: { not: post.id } },
    orderBy: { createdAt: 'desc' },
    take: 3,
    include: { author: true }
  });

  const related = relatedPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || "",
    category: "Article",
    author: { 
      name: p.author?.name || "sureCova Team", 
      role: "Contributor", 
      avatar: "/doc2.jpg" 
    },
    date: p.createdAt.toISOString(),
    readTime: "5 min read",
    cover: p.coverImage || "/doc1.jpg",
    content: [],
  }));

  const authorName = post.author?.name || "sureCova Team";
  const authorAvatar = "/doc2.jpg";

  return (
    <main className="bg-white pb-24">
      <article className="px-4 pt-28 sm:pt-32">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="mx-auto max-w-3xl px-5 sm:px-0">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-950/60 transition-colors hover:text-brand-950"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={2} />
              Back to blog
            </Link>

            <span className="mt-6 inline-block rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700">
              Article
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-[2.6rem]">
              {post.title}
            </h1>

            <div className="mt-6 flex items-center gap-3">
              <img
                src={authorAvatar}
                alt=""
                className="h-11 w-11 rounded-full object-cover"
              />
              <div className="text-sm">
                <p className="font-semibold text-brand-950">{authorName}</p>
                <p className="text-brand-950/50">
                  {new Date(post.createdAt).toLocaleDateString()} · 5 min read
                </p>
              </div>
            </div>
          </div>

          {/* Cover */}
          {post.coverImage && (
            <div className="mx-auto mt-8 max-w-4xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          )}

          {/* Body */}
          <div className="mx-auto mt-10 max-w-3xl px-5 sm:px-0">
            <div 
              className="prose prose-lg prose-brand max-w-none text-brand-950/75 leading-[1.75]"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <ShareButtons title={post.title} />

            {/* CTA */}
            <div className="mt-12 rounded-2xl bg-brand-950 p-7 text-white sm:p-9">
              <h3 className="text-xl font-bold">Find your personal doctor</h3>
              <p className="mt-2 text-[15px] text-brand-100/75">
                Browse verified specialists and subscribe to the doctor who fits your
                exact condition.
              </p>
              <Link
                href="/find-a-doctor"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-950 transition-colors hover:bg-brand-100"
              >
                Find a Doctor
                <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </Container>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 px-4">
          <Container className="max-w-none px-0 sm:px-0 lg:px-0">
            <div className="px-5 sm:px-14">
              <h2 className="text-xl font-bold tracking-tight text-brand-950">
                Keep reading
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((p) => (
                  <PostCard key={p.slug} post={p as any} />
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}
