/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Image from "next/image";
import { type Post, formatDate } from "./posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-900/5"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand-700 shadow-sm backdrop-blur">
          {post.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-brand-950 group-hover:text-brand-700">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-[14px] leading-relaxed text-brand-950/60">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center gap-3 border-t border-brand-100 pt-4">
          <img
            src={post.author.avatar}
            alt=""
            className="h-8 w-8 rounded-full object-cover"
          />
          <div className="min-w-0 text-xs">
            <p className="font-semibold text-brand-950">{post.author.name}</p>
            <p className="text-brand-950/50">
              {formatDate(post.date)} · {post.readTime}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
