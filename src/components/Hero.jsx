import React from "react";
import styles from "../styles/hero.module.css";


export default function Hero({ sceneLabel, lines = [], pageNumber = "1." }) {
  const [l0, l1, l2, l3] = lines;

  return (
    <section className={styles.page}>
      {/* número de página arriba derecha */}
      <div className={styles.pageNumber}>{pageNumber}</div>

      {/* bloque central */}
      <div className={styles.heroWrap}>
        {sceneLabel && <p className={styles.scene}>{sceneLabel}</p>}

        {l0 && <h1 className={styles.line0}>{l0}</h1>}

        <p className={styles.lineGroup}>
          {l1 && <span className={styles.line1}>{l1}</span>}
          {l2 && <span className={styles.line2}>{l2}</span>}
          {l3 && <span className={styles.line3}>{l3}</span>}
        </p>
      </div>
    </section>
  );
}