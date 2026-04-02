import styles from './Footer.module.css';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.container}`}>
        <div className={styles.brand}>
          <Image src="/teramind.png" alt="TeraMind Logo" width={32} height={32} className={styles.logoImg} />
          <span className="text-gradient">TeraMind Lab</span>
        </div>
        <div className={styles.links}>
          <a href="https://tservice.tech" target="_blank" rel="noopener noreferrer">TService Home</a>
          <a href="https://huggingface.co/teramind" target="_blank" rel="noopener noreferrer">Hugging Face</a>
          <a href="https://github.com/ts-mind" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <div className={styles.copy}>
          &copy; {new Date().getFullYear()} TService Research & Development. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
