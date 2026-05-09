import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.9]);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-between overflow-hidden bg-gradient-to-b from-zenpop-bg to-[#080c17] pt-20 pb-10">
      {/* Background Animated Elements */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-zenpop-primary/20 blur-[100px] top-1/4 -left-1/4"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-zenpop-secondary/20 blur-[100px] bottom-1/4 -right-1/4"
        animate={{
          x: [0, -100, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Top Text */}
      <motion.div
        className="z-10 text-center px-4 w-full mt-12"
        style={{ y: y1, opacity, scale }}
      >
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-display font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 opacity-20 uppercase">
            Énergie
          </h1>
        </motion.div>
      </motion.div>

      {/* Bottom Text & CTA */}
      <motion.div
        className="z-10 text-center px-4 mb-12 flex flex-col items-center"
        style={{ opacity }}
      >
        <motion.p
          className="text-xl md:text-2xl font-light text-gray-300 max-w-2xl mx-auto mb-8 bg-zenpop-bg/50 backdrop-blur-sm p-4 rounded-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Le kombucha nouvelle génération. <span className="font-semibold text-white">Éveillez vos sens.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <button className="px-8 py-4 bg-white text-zenpop-bg rounded-full font-bold text-lg hover:bg-zenpop-primary hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_50px_rgba(16,185,129,0.6)]">
            Découvrir l'expérience
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
      >
        <ArrowDown className="text-white/50 w-8 h-8" />
      </motion.div>
    </section>
  );
};

export default Hero;
