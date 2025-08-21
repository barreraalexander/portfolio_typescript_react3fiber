"use client";
import styles from "./page.module.css";

import { AppContextProvider } from "./appData";

import Hero from "./components/Hero";



export default function Home() {
    return (
    <AppContextProvider>
    <div className={styles.page}>
        <main>
            <Hero/>
        </main>
    </div>
    </AppContextProvider>
  );
}
