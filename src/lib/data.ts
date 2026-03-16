// src/lib/data.ts
import { SiteConfig, Category, Product, PromoCard } from './types';
import siteConfigData from '@/data/site-config.json';
import categoriesData from '@/data/categories.json';
import productsData from '@/data/products.json';
import promoCardsData from '@/data/promo-cards.json';

export const getSiteConfig = (): SiteConfig => {
  return siteConfigData as SiteConfig;
};

export const getCategories = (): Category[] => {
  return categoriesData as Category[];
};

export const getProducts = (): Product[] => {
  return productsData as Product[];
};

export const getProductsByCategory = (categoryId: string): Product[] => {
  return getProducts().filter(p => p.categoryId === categoryId && p.isActive);
};

export const getProductBySlug = (slug: string): Product | undefined => {
  return getProducts().find(p => p.slug === slug);
};

export const getFeaturedProducts = (): Product[] => {
  return getProducts().filter(p => p.isFeatured && p.isActive);
};

export const getPromoCards = (): PromoCard[] => {
  return (promoCardsData as PromoCard[]).sort((a, b) => a.order - b.order);
};
