import { getPrisma } from "@/lib/prisma";
import BlogEditorForm from "@/components/admin/BlogEditorForm";
import { notFound } from "next/navigation";

type BlogPostFormData = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  seoTitle: string;
  seoDescription: string;
  published: boolean;
};

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const prisma = getPrisma();
  
  let initialData: BlogPostFormData = {
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    coverImage: "",
    seoTitle: "",
    seoDescription: "",
    published: false,
  };

  if (id !== "new") {
    const post = await prisma.blogPost.findUnique({
      where: { id },
    });

    if (!post) {
      notFound();
    }

    initialData = {
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt || "",
      content: post.content,
      coverImage: post.coverImage || "",
      seoTitle: post.seoTitle || "",
      seoDescription: post.seoDescription || "",
      published: post.published,
    };
  }

  return <BlogEditorForm initialData={initialData} />;
}
