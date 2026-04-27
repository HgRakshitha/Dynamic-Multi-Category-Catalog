'use client';

import Link from 'next/link';
import { Search, ShoppingBag, Menu } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={`${styles.nav} glass`}>
      <div className={`${styles.container} container`}>
        <Link href="/" className={styles.logo}>
          <span className="text-gradient">ULTRA</span>CATALOG
        </Link>
        
        <div className={styles.navLinks}>
          <Link href="/" className={styles.link}>Home</Link>
          <a href="#" className={styles.link}>Categories</a>
          <a href="#" className={styles.link}>Showcase</a>
        </div>

        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Search">
            <Search size={20} />
          </button>
          <button className={styles.iconBtn} aria-label="Cart">
            <ShoppingBag size={20} />
          </button>
          <button className={`${styles.iconBtn} ${styles.mobileMenu}`} aria-label="Menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}
