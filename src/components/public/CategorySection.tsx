// src/components/public/CategorySection.tsx
import styles from './CategorySection.module.css';
import { Category } from '@/lib/types';
import { getProductsByCategory } from '@/lib/data';
import ProductGrid from './ProductGrid';

interface CategorySectionProps {
  category: Category;
}

export default function CategorySection({ category }: CategorySectionProps) {
  const products = getProductsByCategory(category.id);

  if (products.length === 0) return null;

  return (
    <section className={`${styles.section} fade-in-up`}>
      <div className={styles.banner}>
        <span className={styles.dot}></span>
        <h2 className={styles.title}>{category.name}</h2>
        <span className={styles.dot}></span>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
