"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Plus, PencilLine, Save, Trash2, X } from "lucide-react";
import { motion } from "framer-motion";
import type { AdminBlog, BlogDraft } from "./dashboard-data";

interface BlogsManagerProps {
  blogs: AdminBlog[];
  onCreateBlog: (blog: BlogDraft) => void;
  onUpdateBlog: (id: string, blog: BlogDraft) => void;
  onDeleteBlog: (id: string) => void;
}

const emptyDraft: BlogDraft = {
  title: "",
  category: "PROCESS",
  date: new Date().toISOString().slice(0, 10),
  readTime: "05 MIN",
  status: "Draft",
  excerpt: "",
  image: "/products/art1.png",
};

export default function BlogsManager({ blogs, onCreateBlog, onUpdateBlog, onDeleteBlog }: BlogsManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<BlogDraft>(emptyDraft);

  const blogCounts = useMemo(
    () => ({
      published: blogs.filter((blog) => blog.status === "Published").length,
      draft: blogs.filter((blog) => blog.status === "Draft").length,
    }),
    [blogs],
  );

  const resetForm = () => {
    setEditingId(null);
    setDraft(emptyDraft);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (editingId) {
      onUpdateBlog(editingId, draft);
    } else {
      onCreateBlog(draft);
    }

    resetForm();
  };

  const beginEdit = (blog: AdminBlog) => {
    setEditingId(blog.id);
    setDraft({
      title: blog.title,
      category: blog.category,
      date: blog.date,
      readTime: blog.readTime,
      status: blog.status,
      excerpt: blog.excerpt,
      image: blog.image,
    });
  };

  const isEditing = editingId !== null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <span className="glassBadge inline-flex px-3 py-1 text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">Blog editor</span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Blogs and editorial notes</h1>
            <p className="text-sm text-[var(--gray)]">Draft, publish, or retire the archive without changing the public route structure.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs uppercase tracking-[0.24em] text-[var(--gray-light)]">
          <div className="catalogSurface rounded-[var(--radius-card)] border px-4 py-3 text-center">
            <strong className="block text-lg text-[var(--white)]">{blogs.length}</strong>
            Entries
          </div>
          <div className="catalogSurface rounded-[var(--radius-card)] border px-4 py-3 text-center">
            <strong className="block text-lg text-[var(--green)]">{blogCounts.published}</strong>
            Live
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="catalogSurface rounded-[var(--radius-card)] border p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">{isEditing ? "Edit post" : "Create post"}</p>
            <h2 className="text-xl font-bold">{isEditing ? "Refine the selected article" : "Add a new note to the archive"}</h2>
          </div>

          {isEditing && (
            <button type="button" onClick={resetForm} className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-[var(--gray-light)] transition-colors hover:text-[var(--white)]">
              <X size={16} />
              Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2 lg:col-span-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Title</label>
            <input required value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} className="w-full px-4 py-3 text-sm" placeholder="Blog title" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Category</label>
            <input required value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className="w-full px-4 py-3 text-sm" placeholder="PROCESS" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Read time</label>
            <input required value={draft.readTime} onChange={(event) => setDraft({ ...draft, readTime: event.target.value })} className="w-full px-4 py-3 text-sm" placeholder="05 MIN" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Date</label>
            <input required type="date" value={draft.date} onChange={(event) => setDraft({ ...draft, date: event.target.value })} className="w-full px-4 py-3 text-sm" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Status</label>
            <select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as BlogDraft["status"] })} className="w-full px-4 py-3 text-sm">
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Image path</label>
            <input required value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} className="w-full px-4 py-3 text-sm" placeholder="/products/art1.png" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Excerpt</label>
            <textarea required value={draft.excerpt} onChange={(event) => setDraft({ ...draft, excerpt: event.target.value })} className="min-h-28 w-full px-4 py-3 text-sm" placeholder="One or two sentences that appear in the editorial catalog" />
          </div>

          <div className="lg:col-span-2 flex justify-end">
            <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 glassBadge text-sm font-bold uppercase tracking-[0.24em] text-[var(--green)] transition-colors hover:bg-[var(--green)] hover:text-[var(--black)]">
              {isEditing ? <Save size={16} /> : <Plus size={16} />}
              {isEditing ? "Save post" : "Add post"}
            </button>
          </div>
        </form>
      </motion.div>

      <div className="overflow-hidden rounded-[var(--radius-card)] border catalogSurface">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[rgba(247,249,244,0.16)] text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">
              <th className="p-4">Post</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id} className="border-b border-[rgba(247,249,244,0.08)] transition-colors hover:bg-[rgba(247,249,244,0.02)]">
                <td className="p-4 align-top">
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-[rgba(247,249,244,0.16)] bg-[rgba(255,255,255,0.02)]">
                      <Image src={blog.image} alt="" fill sizes="64px" className="object-cover" />
                    </div>
                    <div>
                      <div className="font-bold text-[var(--white)]">{blog.title}</div>
                      <div className="text-xs uppercase tracking-[0.22em] text-[var(--gray)]">{blog.category}</div>
                      <div className="mt-2 text-[10px] uppercase tracking-[0.22em] text-[var(--gray-light)]">{blog.readTime}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 align-top text-sm text-[var(--gray-light)]">{blog.date}</td>
                <td className="p-4 align-top text-sm">
                  <span className={`inline-flex border px-2 py-1 text-xs uppercase tracking-[0.22em] ${blog.status === "Published" ? "border-[var(--green)] text-[var(--green)]" : "border-[var(--yellow)] text-[var(--yellow)]"}`}>
                    {blog.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button type="button" onClick={() => beginEdit(blog)} className="p-2 text-[var(--gray-light)] transition-colors hover:text-[var(--green)]" aria-label={`Edit ${blog.title}`}>
                      <PencilLine size={16} />
                    </button>
                    <button type="button" onClick={() => onDeleteBlog(blog.id)} className="p-2 text-[var(--gray-light)] transition-colors hover:text-[var(--red)]" aria-label={`Delete ${blog.title}`}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {blogs.length === 0 && <div className="p-8 text-center text-sm text-[var(--gray)]">No blog posts are defined yet.</div>}
      </div>
    </div>
  );
}
