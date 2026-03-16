// src/components/public/ContactFloat.tsx
import styles from './ContactFloat.module.css';
import { getSiteConfig } from '@/lib/data';

export default function ContactFloat() {
  const config = getSiteConfig();

  return (
    <a 
      href={`https://zalo.me/${config.zaloNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.float}
      title="Liên hệ Zalo"
    >
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg" 
        alt="Zalo" 
        className={styles.icon}
      />
    </a>
  );
}
