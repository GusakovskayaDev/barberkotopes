// src/components/layout/Header.js
'use client';

import Link from 'next/link';
import styles from './Header.module.css';
import grid from '@/styles/Grid.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={grid.container}>
        <div className={grid.row}>
          {/* Левая часть: логотип (изображение ИЛИ текст) */}
          <div className={grid['col-3']}>
            <Link href="/" className={styles.logoLink}>
              <img src="/logo.png" alt="BarberKotopes" className={styles.logo} />
              <span className={styles.logoText}>BarberKotopes</span>
            </Link>
          </div>

          {/* Центр: меню */}
          <div className={grid['col-6']} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <nav>
              <ul className={styles.nav}>
                {['Услуги', 'Портфолио', 'Отзывы', 'Курсы', 'О нас', 'Контакты'].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase() === 'услуги' ? '' : item.toLowerCase()}`}
                      className={styles.navLink}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Правая часть: соцсети */}
          <div className={grid['col-3']} style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
            <div className={styles.socials}>
              <a
                href="https://t.me/ваш_ник"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className={styles.socialIcon}
                style={{ backgroundColor: '#0088cc' }}
              >
                T
              </a>
              <a
                href="https://wa.me/79000000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className={styles.socialIcon}
                style={{ backgroundColor: '#25D366' }}
              >
                W
              </a>
              <a
                href="https://vk.com/ваш_профиль"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="VK"
                className={styles.socialIcon}
                style={{ backgroundColor: '#0077ff' }}
              >
                V
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}