"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import TiptapEditor from "@/components/admin/TiptapEditor";

type BlogPost = {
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

export default function BlogEditorForm({ initialData }: { initialData: BlogPost }) {
  const router = useRouter();
  const [data, setData] = useState<BlogPost>(initialData);
  const [saving, setSaving] = useState(false);
  const [saveType, setSaveType] = useState<"draft" | "publish" | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(null);

  const handleSave = async (published: boolean) => {
    setSaving(true);
    setSaveType(published ? "publish" : "draft");
    setSuccessMessage(null);
    try {
      let finalCoverImage = data.coverImage;

      // Upload image to Cloudinary ONLY when saving the post
      if (coverFile) {
        const formData = new FormData();
        formData.append("file", coverFile);

        const res = await fetch("/api/admin/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) throw new Error("Image upload failed");
        
        const result = await res.json();
        finalCoverImage = result.secure_url;
      }

      const response = await fetch("/api/admin/blog", {
        method: data.id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, coverImage: finalCoverImage, published }),
      });

      if (!response.ok) throw new Error("Failed to save post");
      
      setSuccessMessage(published ? "Blog post published successfully!" : "Draft saved successfully!");
      
      setTimeout(() => {
        router.push("/admin/blog");
        router.refresh();
      }, 1500);
    } catch (error) {
      console.error(error);
      alert("Failed to save post");
      setSaving(false);
      setSaveType(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto pb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
          {data.id ? "Edit Post" : "New Post"}
        </h1>
        <div className="flex gap-3">
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="flex-1 sm:flex-none rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
          >
            {saving && saveType === "draft" && (
              <svg className="animate-spin h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            )}
            {saving && saveType === "draft" ? "Saving..." : "Save Draft"}
          </button>
          <button
            onClick={() => handleSave(true)}
            disabled={saving}
            className="flex-1 sm:flex-none rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5"
          >
            {saving && saveType === "publish" && (
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            )}
            {saving && saveType === "publish" ? "Publishing..." : "Publish"}
          </button>
        </div>
      </div>

      {successMessage && (
        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 flex items-center gap-2.5 shadow-sm transition-all duration-300">
          <svg className="h-5 w-5 text-green-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-semibold">{successMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl md:col-span-2 p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">Title</label>
                <div className="mt-2">
                  <input
                    type="text"
                    value={data.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      const currentSlug = data.slug;
                      const oldGeneratedSlug = data.title
                        .toLowerCase()
                        .replace(/[^a-z0-9\s-]/g, "")
                        .replace(/[\s_]+/g, "-");
                      
                      const newSlug = (!currentSlug || currentSlug === oldGeneratedSlug)
                        ? title
                            .toLowerCase()
                            .replace(/[^a-z0-9\s-]/g, "")
                            .replace(/[\s_]+/g, "-")
                        : currentSlug;

                      setData({ ...data, title, slug: newSlug });
                    }}
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-brand-600 sm:text-sm sm:leading-6 px-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">Content</label>
                <div className="mt-2">
                  <TiptapEditor 
                    content={data.content} 
                    onChange={(html) => setData({ ...data, content: html })} 
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-1 space-y-6">
          <div className="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl p-6">
            <h2 className="text-base font-semibold leading-7 text-gray-900 mb-4">Post Settings</h2>
            
            <div className="space-y-6">
              <div>
                <label className="flex items-center gap-1.5 text-sm font-medium leading-6 text-gray-900">
                  <span>URL Slug</span>
                  <div className="group relative inline-block">
                    <svg className="h-4 w-4 text-gray-400 hover:text-gray-600 cursor-help transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 rounded-lg bg-gray-900 p-3 text-xs font-normal text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100">
                      <p className="font-semibold mb-1">What is a URL Slug?</p>
                      <p className="text-gray-300">It is the user-friendly part of the web address for this post.</p>
                      <p className="mt-1.5 text-gray-400"><strong className="text-white">Example:</strong> title "My Blog Post" becomes <code className="bg-gray-800 px-1 py-0.5 rounded text-brand-300">my-blog-post</code></p>
                      <div className="absolute top-full left-1/2 -mt-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-gray-900"></div>
                    </div>
                  </div>
                </label>
                <div className="mt-2">
                  <input
                    type="text"
                    value={data.slug}
                    onChange={(e) => {
                      const formatted = e.target.value
                        .toLowerCase()
                        .replace(/[^a-z0-9\s-]/g, "")
                        .replace(/[\s_]+/g, "-");
                      setData({ ...data, slug: formatted });
                    }}
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-brand-600 sm:text-sm px-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">Cover Image</label>
                <div className="mt-2 flex items-center gap-4">
                  {(coverPreview || data.coverImage) && (
                    <img 
                      src={coverPreview || data.coverImage} 
                      alt="Cover" 
                      className="h-16 w-16 rounded-md object-cover border border-gray-200" 
                    />
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;

                      // Create a local preview and store the file to upload on save
                      setCoverFile(file);
                      setCoverPreview(URL.createObjectURL(file));
                    }}
                    className="block w-full text-sm text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">Excerpt</label>
                <div className="mt-2">
                  <textarea
                    rows={3}
                    value={data.excerpt}
                    onChange={(e) => setData({ ...data, excerpt: e.target.value })}
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-brand-600 sm:text-sm px-3"
                  />
                </div>
              </div>

              <hr className="border-gray-200" />

              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">SEO Title</label>
                <div className="mt-2">
                  <input
                    type="text"
                    value={data.seoTitle}
                    onChange={(e) => setData({ ...data, seoTitle: e.target.value })}
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-brand-600 sm:text-sm px-3"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium leading-6 text-gray-900">SEO Description</label>
                <div className="mt-2">
                  <textarea
                    rows={3}
                    value={data.seoDescription}
                    onChange={(e) => setData({ ...data, seoDescription: e.target.value })}
                    className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-brand-600 sm:text-sm px-3"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
