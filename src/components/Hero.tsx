import styles from './Hero.module.css';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.backgroundGlow}></div>
      <div className="container">
        <div className={styles.content}>
          <div className={`${styles.badge} animate-fade-in`}>
            <span className={styles.pulse}></span>
            TService Research &amp; Development
          </div>
          <h1 className={`${styles.title} animate-fade-in delay-100`}>
            Shaping the future of <br />
            <span className="text-gradient">AI interaction</span> with human life.
          </h1>
          <p className={`${styles.subtitle} animate-fade-in delay-200`}>
            Welcome to TeraMind Lab. We pursue foundational research in complex systems, 
            artificial general intelligence, and the mechanics of luck—building custom AI personas that breathe life into the digital world.
          </p>
          <div className={`${styles.actions} animate-fade-in delay-300`}>
            <a href="#projects" className="btn btn-primary">Our Projects</a>
            <a href="#publications" className="btn btn-outline">Read Research</a>
            <a href="https://huggingface.co/teramind" target="_blank" rel="noopener noreferrer" className={styles.textLink}>
               View Hugging Face Models &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
