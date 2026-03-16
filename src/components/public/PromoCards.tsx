// src/components/public/PromoCards.tsx
'use client';
import { useEffect, useState } from 'react';
import styles from './PromoCards.module.css';
import { PromoCard } from '@/lib/types';

export default function PromoCards() {
  const [cards, setCards] = useState<PromoCard[]>([]);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await fetch('/api/admin/promo-cards');
        const data = await res.json();
        setCards(data.filter((c: PromoCard) => c.isActive));
      } catch (error) {
        console.error('Failed to fetch promo cards:', error);
      }
    };
    fetchCards();
  }, []);

  if (cards.length === 0) return null;

  return (
    <div className={styles.container}>
      {cards.map((card) => {
        if (card.type === 'zalo_group') {
          return (
            <div key={card.id}>
              <h3 className={styles.title}>{card.title}</h3>
              <a 
                href={card.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`${styles.card} ${styles.zaloCard}`}
              >
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className={styles.zaloAvatar}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://placehold.co/150x150/2A0808/D4A843?text=QL`;
                  }}
                />
                <div className={styles.zaloGroupName}>{card.subtitle}</div>
                <p className={styles.zaloDescription}>{card.description}</p>
                {card.qrCode && (
                  <div className={styles.qrCode}>
                    <img 
                      src={card.qrCode} 
                      alt="QR Code" 
                      style={{ width: '100%', height: '100%' }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://placehold.co/200x200/FFFFFF/000000?text=QR`;
                      }}
                    />
                  </div>
                )}
                <div className={styles.zaloLink}>{card.link?.replace('https://', '')}</div>
              </a>
            </div>
          );
        }

        if (card.type === 'branding') {
          return (
            <div key={card.id} className={`${styles.card} ${styles.brandingCard}`}>
              <img 
                src={card.image} 
                alt={card.title} 
                className={styles.brandingLogo} 
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://placehold.co/300x300/1a1515/D4A843?text=LOGO`;
                }}
              />
              <div className={styles.brandingText}>{card.title}</div>
              <div className={styles.brandingSub}>{card.subtitle}</div>
            </div>
          );
        }

        // Banner or Voucher
        return (
          <a 
            key={card.id}
            href={card.link || '#'} 
            target={card.link ? "_blank" : "_self"}
            rel="noopener noreferrer" 
            className={styles.card}
          >
            <img 
              src={card.image} 
              alt={card.title} 
              className={styles.banner} 
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://placehold.co/600x300/2A0808/D4A843?text=${encodeURIComponent(card.title || 'Banner')}`;
              }}
            />
          </a>
        );
      })}
    </div>
  );
}
