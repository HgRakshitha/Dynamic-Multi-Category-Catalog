'use client';

import { use } from 'react';
import catalogData from '@/data/catalog.json';
import styles from './item.module.css';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Share2, Info, ChevronRight, Zap } from 'lucide-react';

export default function ItemDetail({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const itemName = decodeURIComponent(params.name);
  const item = catalogData.find(i => i.itemname === itemName);

  if (!item) {
    notFound();
  }

  return (
    <div className={styles.wrapper}>
      <Navbar />
      
      <main className={styles.main}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className={styles.backLink}>
              <ArrowLeft size={18} />
              Back to Catalog
            </Link>
          </motion.div>

          <div className={styles.grid}>
            {/* Visuals Column */}
            <motion.div 
              className={styles.visuals}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <div className={`${styles.imageContainer} glass`}>
                <img src={item.image} alt={item.itemname} className={styles.mainImage} />
                <div className={styles.imageOverlay}></div>
              </div>
            </motion.div>

            {/* Content Column */}
            <motion.div 
              className={styles.content}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className={styles.header}>
                <span className={styles.categoryBadge}>{item.category}</span>
                <h1 className={styles.title}>{item.itemname}</h1>
                <p className={styles.description}>
                  This premium asset from our <span className="text-gradient">{item.category}</span> collection 
                  represents the pinnacle of design and performance in its class.
                </p>
              </div>

              <div className={styles.statsSection}>
                <div className={styles.sectionHeader}>
                  <Zap size={18} className={styles.icon} />
                  <h2>Technical Specifications</h2>
                </div>
                
                <div className={styles.propsGrid}>
                  {item.itemprops.map((prop, index) => (
                    <motion.div 
                      key={index} 
                      className={`${styles.propCard} glass`}
                      whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.06)' }}
                    >
                      <span className={styles.propLabel}>{prop.label}</span>
                      <span className={styles.propValue}>{prop.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className={styles.actions}>
                <button className={styles.primaryBtn}>
                  Reserve Now
                  <ChevronRight size={18} />
                </button>
                <button className={styles.secondaryBtn}>
                  <Share2 size={18} />
                </button>
              </div>

              <div className={styles.infoNote}>
                <Info size={16} />
                <span>Price and availability are subject to change based on region.</span>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
