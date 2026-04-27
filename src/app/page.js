'use client';

import { useState, useMemo } from 'react';
import catalogData from '@/data/catalog.json';
import styles from './page.module.css';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, LayoutGrid, List } from 'lucide-react';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categoriesList = ['All', ...new Set(catalogData.map(item => item.category))];

  const filteredItems = useMemo(() => {
    return catalogData.filter(item => {
      const matchesSearch = item.itemname.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className={styles.wrapper}>
      <Navbar />
      
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className="container">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className={styles.title}>
                Next-Gen <span className="text-gradient">Collections</span>
              </h1>
              <p className={styles.subtitle}>
                Experience the future of cataloging with our dynamic, interactive showcase of premium assets.
              </p>
            </motion.div>

            {/* Filter Bar */}
            <motion.div 
              className={`${styles.filterBar} glass`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className={styles.searchWrapper}>
                <Search className={styles.searchIcon} size={18} />
                <input 
                  type="text" 
                  placeholder="Search assets..." 
                  className={styles.searchInput}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              
              <div className={styles.categories}>
                {categoriesList.map(category => (
                  <button
                    key={category}
                    className={`${styles.catBtn} ${selectedCategory === category ? styles.active : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Results Section */}
        <section className="container">
          <div className={styles.resultsHeader}>
            <p className={styles.resultsCount}>Showing {filteredItems.length} results</p>
          </div>

          <motion.div 
            layout
            className={styles.grid}
          >
            <AnimatePresence mode='popLayout'>
              {filteredItems.map((item, index) => (
                <motion.div
                  layout
                  key={item.itemname}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <Link href={`/item/${encodeURIComponent(item.itemname)}`} className={`${styles.card} glass`}>
                    <div className={styles.imageWrapper}>
                      <img src={item.image} alt={item.itemname} className={styles.image} />
                      <div className={styles.cardOverlay}>
                        <span className={styles.viewLabel}>View Details</span>
                      </div>
                    </div>
                    <div className={styles.cardContent}>
                      <div className={styles.cardInfo}>
                        <span className={styles.itemCategory}>{item.category}</span>
                        <h3 className={styles.itemName}>{item.itemname}</h3>
                      </div>
                      <div className={styles.propsPreview}>
                        {item.itemprops.slice(0, 2).map((prop, i) => (
                          <div key={i} className={styles.propTag}>
                            <span className={styles.propLabel}>{prop.label}</span>
                            <span className={styles.propValue}>{prop.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          
          {filteredItems.length === 0 && (
            <div className={styles.noResults}>
              <p>No assets found matching your criteria.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
