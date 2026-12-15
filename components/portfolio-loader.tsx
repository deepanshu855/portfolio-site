import type { CSSProperties, Ref } from "react";
import styles from "./portfolio-loader.module.scss";

// Each row describes the two initials on the same pixel grid.
const monogram = [
  "111100011111",
  "110110110000",
  "110011110000",
  "110011011110",
  "110011000011",
  "110110000011",
  "111100111110",
];

export default function PortfolioLoader({ ref }: { ref: Ref<HTMLDivElement> }) {
  return (
    <div className={styles.loader} ref={ref} role="status" aria-label="Loading Deepanshu Sharma’s portfolio">
      <div className={styles.wordmark} aria-hidden="true">
        <span className={styles.firstName}>Deepanshu</span>
        <div className={styles.signature}>
          <span className={styles.monogram}>
            {monogram.flatMap((row, y) =>
              Array.from(row, (pixel, x) => pixel === "1" && (
                <i
                  key={`${x}-${y}`}
                  style={{
                    gridArea: `${y + 1} / ${x + 1}`,
                    "--drift": `${(x - 5) * 70}%`,
                    "--delay": `${(x + y) * 16}ms`,
                  } as CSSProperties}
                />
              ))
            )}
          </span>
          <span className={styles.surname}>Sharma</span>
        </div>
      </div>
    </div>
  );
}
