import { useRef } from 'react';
import { LazyMotion, MotionConfig, domAnimation, useInView } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Activities } from './components/Activities';
import { Benefits } from './components/Benefits';
import { Footer } from './components/Footer';
import { StickyCTA } from './components/StickyCTA';

export default function App() {
  // El footer ya tiene su propio CTA: el dock inferior se esconde cuando aparece.
  const footerRef = useRef<HTMLElement>(null);
  const footerVisible = useInView(footerRef, { margin: '0px 0px -120px 0px' });

  return (
    // LazyMotion + `m` carga solo las features de animación que usamos (≈ bundle más ligero).
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div id="top" className="min-h-dvh overflow-x-clip bg-white">
          <Header />
          <main>
            <Hero />
            <Activities />
            <Benefits />
          </main>
          <Footer ref={footerRef} />
          <StickyCTA hidden={footerVisible} />
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
