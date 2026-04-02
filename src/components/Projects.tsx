import styles from './Projects.module.css';
import Image from 'next/image';

export default function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className="container">
        <h2 className="section-title text-gradient">AI Personas &amp; Social Agents</h2>
        <p className="section-subtitle">
          Our cutting-edge product divisions bridging the gap between LLMs, historical figures, and modern social media.
        </p>
        
        <div className={styles.grid}>
          <div className="glass-card">
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapper}>
                <Image src="/theta.png" alt="Theta AI" width={50} height={50} className={styles.icon} />
              </div>
              <h3>Theta AI</h3>
            </div>
            <p className={styles.cardDesc}>
              A comprehensive persona-driven agent. ThetaLLM powers our backend research to create robust AI customization based on user preferences. 
              It reads posts across Facebook, Instagram, and search engines autonomously, writing context-aware replies and producing posts.
            </p>
            <a href="https://thetallm.com" target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
              Visit Theta AI &rarr;
            </a>
          </div>

          <div className="glass-card">
            <div className={styles.cardHeader}>
              <div className={styles.iconWrapperAlt}>
                T
              </div>
              <h3>TResurrect &amp; HahLLM</h3>
            </div>
            <p className={styles.cardDesc}>
              Bringing back historical personas. TResurrect acts as our interface for historical preservation, currently running the HahLLM v0.05 model—a customized Humayun Ahmed persona. Hosted at TService, allowing users to interact with legends.
            </p>
            <a href="https://resurrect.tservice.tech/" target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
              Explore TResurrect &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
