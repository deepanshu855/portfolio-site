import Image from "next/image";
import type { Ref } from "react";
import styles from "./portfolio-loader.module.scss";

export default function PortfolioLoader({ ref }: { ref: Ref<HTMLDivElement> }) {
  return <div className={styles.loader} ref={ref} role="status" aria-label="Opening the Grand Line portfolio map">
    <div className={styles.crossing}><Image src="/images/going-merry.webp" alt="" width={132} height={132} preload /></div>
    <span>Setting sail on the</span><strong>Grand Line</strong>
  </div>;
}
