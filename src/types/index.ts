// ========================================
// BRIFFORD PHOTOGRAPHY — TYPE DEFINITIONS
// ========================================

// ---------- Portfolio ----------
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  coverImage: string;
  sortOrder: number;
  projectCount?: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  category?: Category;
  location: string;
  date: string;
  story: string;
  coverImage: string;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt: string;
  seoTitle?: string;
  seoDescription?: string;
  equipmentUsed?: string[];
  brideName?: string;
  groomName?: string;
  images?: ProjectImage[];
  testimonial?: Testimonial;
}

export interface ProjectImage {
  id: string;
  projectId: string;
  url: string;
  cloudinaryId?: string;
  altText: string;
  sortOrder: number;
  width: number;
  height: number;
  aiTags?: string[];
  thumbnailUrl?: string;
}

// ---------- Testimonials ----------
export interface Testimonial {
  id: string;
  clientName: string;
  clientPhoto?: string;
  role?: string;
  content: string;
  rating: number;
  projectId?: string;
  project?: Project;
  isFeatured: boolean;
  isApproved: boolean;
  createdAt: string;
}

// ---------- Blog ----------
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string;
  authorId?: string;
  category: string;
  tags: string[];
  isPublished: boolean;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt: string;
  createdAt: string;
  readTime?: number;
}

// ---------- Contact ----------
export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
  isArchived: boolean;
  createdAt: string;
}

// ---------- Booking ----------
export type ServiceType =
  | "wedding"
  | "graduation"
  | "birthday"
  | "commercial"
  | "corporate"
  | "family"
  | "product"
  | "drone"
  | "fashion"
  | "lifestyle"
  | "engagement"
  | "traditional-wedding";

export type BookingStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "completed"
  | "cancelled";

export type DepositStatus = "pending" | "paid" | "refunded";

export interface Booking {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  location: string;
  packageId?: string;
  package?: Package;
  extras?: string[];
  depositStatus: DepositStatus;
  status: BookingStatus;
  photographerId?: string;
  notes?: string;
  createdAt: string;
}

// ---------- Packages ----------
export type PackageTier = "bronze" | "silver" | "gold" | "corporate" | "wedding" | "custom";

export interface Package {
  id: string;
  name: string;
  tier: PackageTier;
  serviceType: ServiceType;
  description: string;
  hours: number;
  photoCount: number;
  includes: string[];
  price: number;
  currency: string;
  isFeatured: boolean;
}

// ---------- Movies / Films ----------
export interface Movie {
  id: string;
  title: string;
  slug: string;
  poster: string;
  trailerUrl?: string;
  description: string;
  duration: string;
  resolution: string;
  price: number;
  genre: string;
  rating?: number;
  downloadSize?: string;
  streamingUrl?: string;
  isPublished: boolean;
  createdAt: string;
}

// ---------- Store / Products ----------
export type ProductCategory =
  | "prints"
  | "frames"
  | "albums"
  | "canvases"
  | "presets"
  | "luts"
  | "ebooks"
  | "guides"
  | "merchandise";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  images: string[];
  price: number;
  currency: string;
  category: ProductCategory;
  stock?: number;
  isDigital: boolean;
  fileUrl?: string;
  isPublished: boolean;
  createdAt: string;
}

// ---------- FAQ ----------
export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category?: string;
  sortOrder: number;
}

// ---------- Navigation ----------
export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

// ---------- Hero Slide ----------
export interface HeroSlide {
  id: string;
  image: string;
  title?: string;
  subtitle?: string;
}

// ---------- Awards ----------
export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  image?: string;
}

// ---------- Team Member ----------
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  bio: string;
  socials?: {
    instagram?: string;
    twitter?: string;
    linkedin?: string;
  };
}
