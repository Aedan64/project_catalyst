"use client";

import CampaignLink from "./CampaignLink";
import Image from "next/image";
import { useRef } from "react";
import styles from "./Splash.module.css";

const stores = [
  { name: "App Store", url: process.env.NEXT_PUBLIC_APP_STORE_URL },
  { name: "Google Play", url: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL },
];

export default function Splash() {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <div className={styles.page}>
      <Image className={styles.hex} src="/hexgray.png" alt="" width={2000} height={2000} />
      <header className={styles.bar}>
        <span className={styles.brand}>
          <Image src="/favicon.ico" alt="" width={35} height={27} />
          Project Catalyst
        </span>
        <span>SOF Week 2027</span>
      </header>
      <main className={styles.hero}>
        <Image className={styles.wings} src="/warriorsfirst.png" alt="" width={500} height={260} priority />
        <h1>Earn your <span>wings<span className={styles.dot}>.</span></span></h1>
        <p>Download the mobile app or continue in your browser.</p>
        <div className={styles.actions}>
          <button className={styles.primary} onClick={() => dialog.current?.showModal()}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5"/>
            </svg>
            Download the app
          </button>
          <CampaignLink href="/web">Continue on the web
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 12h17m-7-7 7 7-7 7"/>
            </svg>
          </CampaignLink>
          
        </div>
        
      </main>
      <footer className={styles.bar}>
        <span>By Morgan 6</span>
        <span>Unconventional. Irregular. Exceptional.</span>
      </footer>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="download-title">
        <form method="dialog"><button aria-label="Close">×</button></form>
        <h2 id="download-title">Download the app</h2>
        {stores.some(store => store.url) ? (
          stores.map(({name, url}) => url && <a key={name} href={url}>{name} ↗</a>)
        ) : (
          <p>The app isn’t available yet. You can still explore Project Catalyst on the web.</p>
        )}
        <CampaignLink href="/web" onNavigate={() => dialog.current?.close()}>Continue on the web →</CampaignLink>
      </dialog>
    </div>
  );
}
