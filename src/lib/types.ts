// src/lib/types.ts

export type ProductStatus = 'in_stock' | 'sold_out' | 'pre_order';
export type ProductCondition = 'new_with_box' | 'new_no_box' | 'used';

export interface SocialLink {
  platform: 'instagram' | 'facebook' | 'tiktok' | 'youtube' | 'zalo' | 'other';
  url: string;
  label: string;
}

export interface SiteConfig {
  shopName: string;
  avatar: string;
  location: string;
  bio: string;
  socialLinks: SocialLink[];
  zaloNumber: string;
  themeColor: string;
  accentColor: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  order: number;
  isActive: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  price: number;
  priceDisplay: string;
  images: string[];
  description?: string;
  status: ProductStatus;
  condition?: ProductCondition;
  height?: string;
  order: number;
  isActive: boolean;
  isFeatured: boolean;
}

export type PromoCardType = 'zalo_group' | 'branding' | 'banner' | 'voucher';

export interface PromoCard {
  id: string;
  type: PromoCardType;
  title?: string;
  subtitle?: string;
  description?: string;
  image: string;
  link?: string;
  qrCode?: string;
  order: number;
  isActive: boolean;
}
