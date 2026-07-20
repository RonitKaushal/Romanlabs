"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Plus, PencilLine, Save, Trash2, X } from "lucide-react";
import { motion } from "framer-motion";
import type { AdminProduct, ProductDraft } from "./dashboard-data";

interface ProductsManagerProps {
  products: AdminProduct[];
  onCreateProduct: (product: ProductDraft) => void;
  onUpdateProduct: (id: string, product: ProductDraft) => void;
  onDeleteProduct: (id: string) => void;
}

const emptyDraft: ProductDraft = {
  title: "",
  platform: "PS5",
  category: "PS5 Covers",
  price: "$8.00",
  stock: 24,
  status: "Active",
  featured: false,
  image: "/products/art1.png",
  description: "",
};

export default function ProductsManager({ products, onCreateProduct, onUpdateProduct, onDeleteProduct }: ProductsManagerProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<ProductDraft>(emptyDraft);

  const productCounts = useMemo(
    () => ({
      active: products.filter((product) => product.status === "Active").length,
      draft: products.filter((product) => product.status === "Draft").length,
      archived: products.filter((product) => product.status === "Archived").length,
    }),
    [products],
  );

  const syncPlatform = (platform: ProductDraft["platform"]) => {
    setDraft((current) => ({
      ...current,
      platform,
      category: platform === "PS5" ? "PS5 Covers" : "PS4 Covers",
    }));
  };

  const resetForm = () => {
    setEditingId(null);
    setDraft(emptyDraft);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (editingId) {
      onUpdateProduct(editingId, draft);
    } else {
      onCreateProduct(draft);
    }

    resetForm();
  };

  const beginEdit = (product: AdminProduct) => {
    setEditingId(product.id);
    setDraft({
      title: product.title,
      platform: product.platform,
      category: product.category,
      price: product.price,
      stock: product.stock,
      status: product.status,
      featured: product.featured,
      image: product.image,
      description: product.description,
    });
  };

  const isEditing = editingId !== null;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <span className="glassBadge inline-flex px-3 py-1 text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">Product inventory</span>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Products and bundles</h1>
            <p className="text-sm text-[var(--gray)]">Add, remove, and customize the cover-art catalog without leaving the dashboard.</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-xs uppercase tracking-[0.24em] text-[var(--gray-light)]">
          <div className="catalogSurface rounded-[var(--radius-card)] border px-4 py-3 text-center">
            <strong className="block text-lg text-[var(--white)]">{products.length}</strong>
            Items
          </div>
          <div className="catalogSurface rounded-[var(--radius-card)] border px-4 py-3 text-center">
            <strong className="block text-lg text-[var(--green)]">{productCounts.active}</strong>
            Active
          </div>
          <div className="catalogSurface rounded-[var(--radius-card)] border px-4 py-3 text-center">
            <strong className="block text-lg text-[var(--yellow)]">{productCounts.draft + productCounts.archived}</strong>
            Review
          </div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="catalogSurface rounded-[var(--radius-card)] border p-6">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--gray-light)]">{isEditing ? "Edit record" : "Create record"}</p>
            <h2 className="text-xl font-bold">{isEditing ? "Refine the selected product" : "Add a new product to the wall"}</h2>
          </div>

          {isEditing && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-[var(--gray-light)] transition-colors hover:text-[var(--white)]"
            >
              <X size={16} />
              Cancel
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Title</label>
            <input required value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} className="w-full px-4 py-3 text-sm" placeholder="Game title or bundle name" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Platform</label>
            <select value={draft.platform} onChange={(event) => syncPlatform(event.target.value as ProductDraft["platform"]) } className="w-full px-4 py-3 text-sm">
              <option value="PS5">PS5</option>
              <option value="PS4">PS4</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Category</label>
            <input required value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })} className="w-full px-4 py-3 text-sm" placeholder="PS5 Covers" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Price</label>
            <input required value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} className="w-full px-4 py-3 text-sm" placeholder="$8.00" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Stock</label>
            <input required type="number" min={0} value={draft.stock} onChange={(event) => setDraft({ ...draft, stock: Number(event.target.value) })} className="w-full px-4 py-3 text-sm" placeholder="24" />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Status</label>
            <select value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as ProductDraft["status"] })} className="w-full px-4 py-3 text-sm">
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
              <option value="Archived">Archived</option>
            </select>
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Image path</label>
            <input required value={draft.image} onChange={(event) => setDraft({ ...draft, image: event.target.value })} className="w-full px-4 py-3 text-sm" placeholder="/products/art1.png" />
          </div>

          <div className="space-y-2 lg:col-span-2">
            <label className="text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">Description</label>
            <textarea required value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} className="min-h-28 w-full px-4 py-3 text-sm" placeholder="Short description visible in the public catalog" />
          </div>

          <label className="inline-flex items-center gap-3 text-sm text-[var(--gray-light)] lg:col-span-2">
            <input type="checkbox" checked={draft.featured} onChange={(event) => setDraft({ ...draft, featured: event.target.checked })} className="h-5 w-5 accent-[var(--green)]" />
            Feature this product on the front page
          </label>

          <div className="lg:col-span-2 flex justify-end">
            <button type="submit" className="inline-flex items-center gap-2 px-5 py-3 glassBadge text-sm font-bold uppercase tracking-[0.24em] text-[var(--green)] transition-colors hover:bg-[var(--green)] hover:text-[var(--black)]">
              {isEditing ? <Save size={16} /> : <Plus size={16} />}
              {isEditing ? "Save product" : "Add product"}
            </button>
          </div>
        </form>
      </motion.div>

      <div className="overflow-hidden rounded-[var(--radius-card)] border catalogSurface">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[rgba(247,249,244,0.16)] text-xs uppercase tracking-[0.28em] text-[var(--gray-light)]">
              <th className="p-4">Item</th>
              <th className="p-4">Platform</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-[rgba(247,249,244,0.08)] transition-colors hover:bg-[rgba(247,249,244,0.02)]">
                <td className="p-4 align-top">
                  <div className="flex items-center gap-4">
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-[rgba(247,249,244,0.16)] bg-[rgba(255,255,255,0.02)]">
                      <Image src={product.image} alt="" fill sizes="64px" className="object-cover" />
                    </div>
                    <div>
                      <div className="font-bold text-[var(--white)]">{product.title}</div>
                      <div className="text-xs uppercase tracking-[0.22em] text-[var(--gray)]">{product.category}</div>
                      <div className="mt-2 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.22em] text-[var(--gray-light)]">
                        {product.featured && <span className="glassBadge px-2 py-1 text-[var(--green)]">Featured</span>}
                        <span className="glassBadge px-2 py-1">{product.id}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="p-4 align-top text-sm text-[var(--gray-light)]">{product.platform}</td>
                <td className="p-4 align-top text-sm font-bold text-[var(--white)]">{product.price}</td>
                <td className="p-4 align-top text-sm text-[var(--white)]">{product.stock}</td>
                <td className="p-4 align-top text-sm">
                  <span className={`inline-flex border px-2 py-1 text-xs uppercase tracking-[0.22em] ${product.status === "Active" ? "border-[var(--green)] text-[var(--green)]" : product.status === "Draft" ? "border-[var(--yellow)] text-[var(--yellow)]" : "border-[var(--gray)] text-[var(--gray-light)]"}`}>
                    {product.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button type="button" onClick={() => beginEdit(product)} className="p-2 text-[var(--gray-light)] transition-colors hover:text-[var(--green)]" aria-label={`Edit ${product.title}`}>
                      <PencilLine size={16} />
                    </button>
                    <button type="button" onClick={() => onDeleteProduct(product.id)} className="p-2 text-[var(--gray-light)] transition-colors hover:text-[var(--red)]" aria-label={`Delete ${product.title}`}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {products.length === 0 && <div className="p-8 text-center text-sm text-[var(--gray)]">No products are defined yet.</div>}
      </div>
    </div>
  );
}
