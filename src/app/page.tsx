import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';
import Publications from '@/components/Publications';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <div id="research" style={{ padding: '2rem 0' }}></div>
      <Projects />
      <Publications />
      <Footer />
    </main>
  );
}
