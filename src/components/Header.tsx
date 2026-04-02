import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={`${styles.header} glass`}>
      <div className="container">
        <div className={styles.nav}>
          <Link href="/" className={styles.logo}>
            <Image src="/teramind.png" alt="TeraMind Logo" width={40} height={40} className={styles.logoImg} />
            <span className="text-gradient">TeraMind Lab</span>
          </Link>
          <nav className={styles.links}>
            <Link href="#research" className={styles.link}>Research</Link>
            <Link href="#projects" className={styles.link}>Projects</Link>
            <Link href="#publications" className={styles.link}>Publications</Link>
            <a href="https://tservice.tech" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
              TService
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
