// src/components/public/ProductModal.tsx
'use client';
import { Product, SiteConfig } from '@/lib/types';
import styles from './ProductModal.module.css';

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  config: SiteConfig;
}

export default function ProductModal({ product, isOpen, onClose, config }: ProductModalProps) {
  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleOverlayClick}>
      <div className={styles.modal}>
        <button className={styles.closeButton} onClick={onClose} aria-label="Đóng">
          ×
        </button>
        
        <div className={styles.content}>
          <div className={styles.imageSection}>
            <img 
              src={product.images[0]} 
              alt={product.name} 
              className={styles.image}
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://placehold.co/600x600/2A0808/D4A843?text=${encodeURIComponent(product.name)}`;
              }}
            />
          </div>

          <div className={styles.infoSection}>
            <div className={styles.category}>
              {product.status === 'in_stock' ? 'Còn hàng' : product.status === 'sold_out' ? 'Hết hàng' : 'Pre-order'}
            </div>
            <h2 className={styles.title}>{product.name}</h2>
            <div className={styles.priceDisplay}>{product.priceDisplay}</div>
            
            <p className={styles.description}>
              {product.description || 'Sản phẩm mô hình cao cấp, chi tiết sắc nét, bền đẹp theo thời gian. Liên hệ ngay để được tư vấn chi tiết.'}
            </p>

            <a 
              href={`https://zalo.me/${config.zaloNumber}?text=${encodeURIComponent(`Chào bạn, mình muốn hỏi mua sản phẩm: ${product.name}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.actionButton}
            >
              <span className={styles.icon}>💬</span>
              Hỏi mua qua Zalo
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
