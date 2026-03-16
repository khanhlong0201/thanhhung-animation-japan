'use client';
import styles from './ProductDetail.module.css';
import { getProductBySlug, getSiteConfig } from '@/lib/data';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  const config = getSiteConfig();

  if (!product) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <Link href="/" className={styles.backButton}>
        <span>←</span> Quay lại trang chủ
      </Link>

      <div className={styles.imageContainer}>
        <img 
          src={product.images[0]} 
          alt={product.name} 
          className={styles.image}
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://placehold.co/600x600/2A0808/D4A843?text=${encodeURIComponent(product.name)}`;
          }}
        />
      </div>

      <div className={styles.info}>
        <div className="flex gap-2 mb-2">
          <span className={`${styles.badge} ${styles['status_' + product.status]}`}>
            {product.status === 'in_stock' ? 'Còn hàng' : product.status === 'sold_out' ? 'Hết hàng' : 'Pre-order'}
          </span>
          {product.condition && (
            <span className={styles.badge} style={{ backgroundColor: 'rgba(212, 168, 67, 0.1)', color: 'var(--accent)', border: '1px solid var(--accent)' }}>
              {product.condition === 'new_with_box' ? 'New Full Box' : product.condition === 'new_no_box' ? 'New No Box' : 'Used'}
            </span>
          )}
        </div>

        <h1 className={styles.name}>{product.name}</h1>
        <div className={styles.price}>{product.priceDisplay}</div>

        <div className={styles.description}>
          {product.description || 'Chưa có mô tả chi tiết cho sản phẩm này.'}
        </div>

        <div className={styles.specs}>
          {product.height && (
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Chiều cao</span>
              <span className={styles.specValue}>{product.height}</span>
            </div>
          )}
          <div className={styles.specItem}>
            <span className={styles.specLabel}>Mã SP</span>
            <span className={styles.specValue}>{product.id}</span>
          </div>
        </div>
      </div>

      <div className={styles.ctaContainer}>
        <p className={styles.instruction}>Chụp màn hình sản phẩm và gửi qua Zalo để mua hàng</p>
        <a 
          href={`https://zalo.me/${config.zaloNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaButton}
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg" 
            alt="Zalo" 
            width="24"
            height="24"
          />
          Liên hệ Zalo mua hàng
        </a>
      </div>
    </div>
  );
}
