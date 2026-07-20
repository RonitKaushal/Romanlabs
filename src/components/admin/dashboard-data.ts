import { BLOG_POSTS } from "@/data/blogs";
import { PRODUCTS_DATA } from "@/data/products";

export type AdminTab = "overview" | "products" | "blogs" | "queries" | "settings";

export type ProductStatus = "Active" | "Draft" | "Archived";
export type ProductPlatform = "PS5" | "PS4";

export interface AdminProduct {
  id: string;
  title: string;
  platform: ProductPlatform;
  category: string;
  price: string;
  stock: number;
  status: ProductStatus;
  featured: boolean;
  image: string;
  description: string;
}

export interface AdminBlog {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  status: "Published" | "Draft";
  excerpt: string;
  image: string;
}

export interface AdminQuery {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  budget: string;
  status: "Unread" | "Read" | "Archived";
}

export interface AdminSiteSettings {
  banner: string;
  supportEmail: string;
  dispatchWindow: string;
  storeStatus: "Open" | "Paused";
}

export interface AdminDashboardState {
  products: AdminProduct[];
  blogs: AdminBlog[];
  queries: AdminQuery[];
  site: AdminSiteSettings;
}

export type ProductDraft = Omit<AdminProduct, "id">;
export type BlogDraft = Omit<AdminBlog, "id">;

export const ADMIN_STORAGE_KEY = "roman-labs-admin-dashboard-state";

const seedProducts = PRODUCTS_DATA.slice(0, 8).map((product, index): AdminProduct => ({
  id: `PRD-${String(index + 1).padStart(3, "0")}`,
  title: product.gameTitle,
  platform: product.platform,
  category: product.category,
  price: index % 2 === 0 ? product.price : product.physicalPrice,
  stock: Math.max(8, 48 - index * 4),
  status: index % 4 === 0 ? "Draft" : "Active",
  featured: index < 3,
  image: product.image,
  description: product.description,
}));

const seedBlogs = BLOG_POSTS.slice(0, 6).map((blog, index): AdminBlog => ({
  id: `BLG-${String(index + 1).padStart(3, "0")}`,
  title: blog.title,
  category: blog.category,
  date: blog.date,
  readTime: blog.readTime,
  status: index % 3 === 0 ? "Draft" : "Published",
  excerpt: blog.excerpt,
  image: blog.image,
}));

const seedQueries: AdminQuery[] = [
  {
    id: "QRY-001",
    name: "Alice Denton",
    email: "alice@example.com",
    subject: "Custom cover bundle",
    message:
      "Can you switch the background tone on the physical cover and keep the sleeve matte? We need the package to feel darker and more collectible.",
    date: "2026-07-20",
    budget: "₹25K — ₹75K",
    status: "Unread",
  },
  {
    id: "QRY-002",
    name: "Bob Smith",
    email: "bob@example.com",
    subject: "Shipping issue",
    message:
      "The parcel arrived a little late but the artwork looks great. Can you confirm whether the replacement case is in stock for a second order?",
    date: "2026-07-19",
    budget: "Under ₹25K",
    status: "Read",
  },
  {
    id: "QRY-003",
    name: "Nina Park",
    email: "nina@studio.dev",
    subject: "Editorial collaboration",
    message:
      "We are planning a feature on weird product storytelling and want to use Roman Labs as the case study. Please send a reply with a collaboration window.",
    date: "2026-07-18",
    budget: "₹2L+",
    status: "Archived",
  },
];

export const defaultAdminState: AdminDashboardState = {
  products: seedProducts,
  blogs: seedBlogs,
  queries: seedQueries,
  site: {
    banner: "Made digital. Made physical. Made weird.",
    supportEmail: "hello@romanlabs.dev",
    dispatchWindow: "3-5 business days",
    storeStatus: "Open",
  },
};

export function hydrateAdminState(value: Partial<AdminDashboardState> | null | undefined): AdminDashboardState {
  return {
    products: Array.isArray(value?.products) ? value.products : defaultAdminState.products,
    blogs: Array.isArray(value?.blogs) ? value.blogs : defaultAdminState.blogs,
    queries: Array.isArray(value?.queries) ? value.queries : defaultAdminState.queries,
    site: {
      ...defaultAdminState.site,
      ...(value?.site ?? {}),
    },
  };
}