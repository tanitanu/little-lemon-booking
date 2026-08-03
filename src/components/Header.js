import React from 'react';
import styles from './Header.module.css';

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <h1>🍋 Little Lemon</h1>
          <p>Mediterranean Restaurant</p>
        </div>
        <nav className={styles.nav}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#menu">Menu</a>
          <a href="#booking">Booking</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;