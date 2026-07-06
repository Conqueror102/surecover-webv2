/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/ui/Container";
import { posts, getPost, formatDate } from "@/features/blog/posts";
import { PostCard } from "@/features/blog/PostCard";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found | sureCova" };
  return { title: `${post.title} | sureCova Blog`, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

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
              {post.category}
            </span>
            <h1 className="mt-4 text-3xl font-bold leading-[1.12] tracking-tight text-brand-950 sm:text-[2.6rem]">
              {post.title}
            </h1>

            <div className="mt-6 flex items-center gap-3">
              <img
                src={post.author.avatar}
                alt=""
                className="h-11 w-11 rounded-full object-cover"
              />
              <div className="text-sm">
                <p className="font-semibold text-brand-950">{post.author.name}</p>
                <p className="text-brand-950/50">
                  {post.author.role} · {formatDate(post.date)} · {post.readTime}
                </p>
              </div>
            </div>
          </div>

          {/* Cover */}
          <div className="mx-auto mt-8 max-w-4xl">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[1.5rem]">
              <Image
                src={post.cover}
                alt={post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Body */}
          <div className="mx-auto mt-10 max-w-3xl px-5 sm:px-0">
            {post.content.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="mt-9 text-xl font-bold tracking-tight text-brand-950 sm:text-2xl">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote key={i} className="my-8 border-l-4 border-brand-400 pl-5 text-lg font-medium italic leading-relaxed text-brand-900">
                    {block.text}
                  </blockquote>
                );
              }
              return (
                <p key={i} className="mt-5 text-[16px] leading-[1.75] text-brand-950/75">
                  {block.text}
                </p>
              );
            })}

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
      <section className="mt-16 px-4">
        <Container className="max-w-none px-0 sm:px-0 lg:px-0">
          <div className="px-5 sm:px-14">
            <h2 className="text-xl font-bold tracking-tight text-brand-950">
              Keep reading
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
