"use client";
import styles from "./page.module.css";

import { Canvas } from '@react-three/fiber';
import { Box } from '@react-three/drei';

import Hero from "./components/Hero";



export default function Home() {
    return (
    <div className={styles.page}>
        <main>
            <Hero/>
        </main>
    </div>
  );
}
