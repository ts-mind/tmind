import styles from './Publications.module.css';

export default function Publications() {
  return (
    <section id="publications" className={styles.publications}>
      <div className="container">
        <h2 className="section-title text-gradient-alt">Research Publications</h2>
        <p className="section-subtitle">
          Discover our latest foundational papers on mathematics, probability, and complex systems dynamics.
        </p>

        <div className={styles.list}>
          <div className={`glass-card ${styles.pubCard}`}>
            <span className={styles.tag}>SSRN Preprint</span>
            <h3 className={styles.title}>The Algorithm of Universe: A Divergence-Integration Principle for Complex Systems</h3>
            <p className={styles.authors}>Md. Takrim-Ul-Alam</p>
            <p className={styles.abstract}>
              We propose a general dynamical principle governing complex systems: Divergence from a seed state, Saturation against capacity limits, and Convergence toward integration or collapse. Strongly validated against 75 years of knowledge evolution data.
            </p>
            <a href="https://dx.doi.org/10.2139/ssrn.6070949" target="_blank" rel="noopener noreferrer" className={styles.doi}>
              DOI: 10.2139/ssrn.6070949 &nearr;
            </a>
          </div>

          <div className={`glass-card ${styles.pubCard}`}>
            <span className={styles.tag}>SSRN / Zenodo</span>
            <h3 className={styles.title}>The Unluck Coefficient: Measuring Fortune as Deviation from Random Expectation</h3>
            <p className={styles.authors}>Md. Takrim-Ul-Alam</p>
            <p className={styles.abstract}>
              A probabilistic framework that reframes luck and unluck as measurable deviations from random expectation, introducing a single summary statistic to capture downside deviation in allocation systems.
            </p>
            <a href="https://doi.org/10.5281/zenodo.17049461" target="_blank" rel="noopener noreferrer" className={styles.doi}>
              DOI: 10.5281/zenodo.17049461 &nearr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
