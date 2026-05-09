import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Flavors from './components/Flavors';
import Footer from './components/Footer';

const Can = ({ scrollYProgress }) => {
  // Use a spring to make the can movements extremely smooth and fluid
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Rotation - constrained Y rotation so the text doesn't mirror backwards
  const rotateZ = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], [0, 15, -15, 20, 0]);
  const rotateX = useTransform(smoothProgress, [0, 0.5, 1], [0, 25, 0]);
  const rotateY = useTransform(smoothProgress, [0, 0.33, 0.66, 1], [0, 45, -45, 0]);

  // Position X: Center -> Right -> Left -> Center
  const x = useTransform(smoothProgress, [0, 0.25, 0.5, 0.75, 1], ["0%", "40vw", "-40vw", "20vw", "0%"]);

  // Position Y: Subtle floating effect tied to scroll
  const y = useTransform(smoothProgress, [0, 0.2, 0.5, 0.8, 1], ["0%", "-5%", "5%", "-5%", "0%"]);

  // Scale: Large in Hero -> smaller in content -> large at footer
  const scale = useTransform(smoothProgress, [0, 0.1, 0.5, 0.9, 1], [1.5, 0.7, 0.8, 0.7, 1.2]);

  return (
    <motion.div
      className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center"
      style={{ perspective: "1200px" }}
    >
      <motion.div
        style={{
          rotateZ,
          rotateX,
          rotateY,
          x,
          y,
          scale,
          transformStyle: "preserve-3d"
        }}
        className="relative w-48 h-[340px] drop-shadow-2xl"
      >
        {/* The Can Body */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-tr from-[#0f5c40] via-zenpop-primary to-zenpop-secondary overflow-hidden flex flex-col items-center justify-center border-t-[6px] border-b-[6px] border-gray-300/80 shadow-[inset_20px_0_40px_rgba(0,0,0,0.6),inset_-20px_0_40px_rgba(255,255,255,0.4),0_20px_50px_rgba(0,0,0,0.5)]">
          {/* Metal Top/Bottom highlights */}
          <div className="absolute top-0 w-full h-6 bg-gradient-to-b from-gray-200 to-gray-500 opacity-90" />
          <div className="absolute bottom-0 w-full h-6 bg-gradient-to-t from-gray-500 to-gray-200 opacity-90" />

          {/* Can Label / Logo */}
          <div className="z-10 rotate-[-10deg] mt-4 flex flex-col items-center">
             <h2 className="text-5xl font-display font-black text-white drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] tracking-tighter">ZEN</h2>
             <h2 className="text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-white to-pink-200 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] tracking-tighter -mt-2">POP</h2>
             <p className="text-[11px] text-center text-white/90 font-bold uppercase tracking-[0.3em] mt-3">Kombucha</p>
          </div>

          {/* Shine effect for cylindrical look */}
          <div className="absolute top-0 left-[15%] w-[30%] h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-40 skew-x-6" />
          <div className="absolute top-0 right-[5%] w-[10%] h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-20" />
        </div>
      </motion.div>
    </motion.div>
  );
};

function App() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis for buttery smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="bg-zenpop-bg text-white selection:bg-zenpop-primary selection:text-white relative">
      <Can scrollYProgress={scrollYProgress} />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col">
        <Hero />
        <Benefits />
        <Flavors />
        <Footer />
      </div>
    </div>
  );
}

export default App;
