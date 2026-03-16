'use client';
import styles from './ProfileHeader.module.css';
import { getSiteConfig } from '@/lib/data';

export default function ProfileHeader() {
  const config = getSiteConfig();

  return (
    <div className={`${styles.header} fade-in-up`}>
      <div className={styles.avatarWrapper}>
        <img 
          src={config.avatar} 
          alt={config.shopName} 
          className={styles.avatar}
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Quy+Lon&background=8B0000&color=fff';
          }}
        />
      </div>
      <h1 className={styles.name}>{config.shopName}</h1>
      <div className={styles.location}>
        <span>📍</span> {config.location}
      </div>
      <p className={styles.bio}>{config.bio}</p>
    </div>
  );
}
