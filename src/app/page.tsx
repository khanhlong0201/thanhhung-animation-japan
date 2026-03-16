// src/app/page.tsx
'use client';
import { useState } from 'react';
import ProfileHeader from '@/components/public/ProfileHeader';
import SocialLinks from '@/components/public/SocialLinks';
import CategorySection from '@/components/public/CategorySection';
import ContactFloat from '@/components/public/ContactFloat';
import PromoCards from '@/components/public/PromoCards';
import ProductModal from '@/components/public/ProductModal';
import { getCategories, getSiteConfig, getProductsByCategory } from '@/lib/data';
import { Product, Category } from '@/lib/types';
import styles from '@/components/public/CategorySection.module.css';
import ProductGrid from '@/components/public/ProductGrid';

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const categories = getCategories().filter(c => c.isActive).sort((a, b) => a.order - b.order);
  const config = getSiteConfig();

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="max-w-screen-xl mx-auto">
      <div className="max-w-lg mx-auto">
        <ProfileHeader />
        <SocialLinks />
      </div>
      
      {categories.map((category) => {
        const products = getProductsByCategory(category.id);
        if (products.length === 0) return null;

        return (
          <section key={category.id} className={`${styles.section} fade-in-up`}>
            <div className={styles.banner}>
              <span className={styles.dot}></span>
              <h2 className={styles.title}>{category.name}</h2>
              <span className={styles.dot}></span>
            </div>
            <ProductGrid products={products} onProductClick={handleProductClick} />
          </section>
        );
      })}

      <ContactFloat />
      <PromoCards />

      {selectedProduct && (
        <ProductModal 
          product={selectedProduct} 
          isOpen={!!selectedProduct} 
          onClose={closeModal} 
          config={config} 
        />
      )}

      <footer className="text-center py-10 opacity-50 text-sm">
        <p>© {new Date().getFullYear()} Quy Lớn Figures</p>
      </footer>
    </div>
  );
}
