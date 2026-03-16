// src/components/public/SocialLinks.tsx
import styles from './SocialLinks.module.css';
import { getSiteConfig } from '@/lib/data';

const PLATFORM_ICONS: Record<string, string> = {
  instagram: '📷',
  facebook: '📘',
  tiktok: '🎵',
  youtube: '▶️',
  zalo: '💬',
  other: '🔗'
};

export default function SocialLinks() {
  const config = getSiteConfig();

  return (
    <div className={`${styles.container} fade-in-up`} style={{ animationDelay: '0.1s' }}>
      {config.socialLinks.map((link, index) => (
        <a 
          key={index}
          href={link.url}
          className={styles.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className={styles.icon}>
            {PLATFORM_ICONS[link.platform] || PLATFORM_ICONS.other}
          </span>
          <span className={styles.label}>{link.label}</span>
        </a>
      ))}
    </div>
  );
}
