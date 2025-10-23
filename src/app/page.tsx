// src/app/page.jsx

import type { NextPage } from "next";
import styles from "./styles/Home.module.css";
import Image from "next/image";

const Home: NextPage = () => {
  return (
    <main className={styles.container}>
      <div className={styles.overlay} />

      <div className={styles.content}>
        {/* 1. A Imagem do Logo */}
        <div className={styles.logo}>
          <Image
            src="./assets/images/logo.png"
            alt="Logo Rick and Morty"
            width={300}
            height={150}
          />
        </div>

        {/* 3. O Campo de Busca */}
        <div className={styles.searchBox}>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Buscar personagem"
          />
          {/* botão de busca */}
          <button className={styles.searchButton}>Buscar</button>
        </div>
      </div>
    </main>
  );
};

export default Home;
