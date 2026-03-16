'use client';
import styles from './ProductCard.module.css';
import { Product } from '@/lib/types';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const content = (
    <div className={`${styles.cardContent} ${product.status === 'sold_out' ? styles.isSoldOut : ''}`}>
      <div className={styles.badges}>
        {product.isFeatured && (
          <span className={styles.featuredBadge}>Hot</span>
        )}
        <div className={styles.priceBadge}>{product.priceDisplay}</div>
      </div>
      
      {product.status === 'pre_order' && (
        <span className={`${styles.statusBadge} ${styles.preOrder}`}>Pre-order</span>
      )}
      
      {product.status === 'sold_out' && (
        <span className={`${styles.statusBadge} ${styles.soldOutBadgeTag}`}>Hết hàng</span>
      )}
      
      <div className={styles.imageContainer}>
        {product.status === 'sold_out' && (
          <div className={styles.soldOutOverlay}>
            <span className={styles.soldOutText}>Hết hàng</span>
          </div>
        )}
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className={styles.image}
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/400x400/2A0808/D4A843?text=${encodeURIComponent(product.name)}`;
          }}
        />
        <div className={styles.nameOverlay}>
          <h3 className={styles.name}>{product.name}</h3>
        </div>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <div className={styles.card} onClick={onClick} style={{ cursor: 'pointer' }}>
        {content}
      </div>
    );
  }

  return (
    <Link href={`/products/${product.slug}`} className={styles.card}>
      {content}
    </Link>
  );
}
