import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FlavorCard = ({ title, color, desc, align }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  const alignmentClass = align === 'left' ? 'mr-auto' : 'ml-auto';

  return (
    <div ref={ref} className="h-screen w-full flex items-center px-4 md:px-20 relative">
      <motion.div
        style={{ y, rotate }}
        className={`w-full max-w-lg rounded-[3rem] p-12 ${color} shadow-2xl relative overflow-hidden ${alignmentClass}`}
      >
        <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
        <div className="relative z-10">
          <h3 className="text-5xl md:text-7xl font-display font-black text-white mb-4 drop-shadow-lg tracking-tight">
            {title}
          </h3>
          <p className="text-white/90 text-xl md:text-2xl font-medium drop-shadow-md">
            {desc}
          </p>
        </div>

        {/* Abstract shape representing the flavor */}
        <motion.div
          className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/20 rounded-full blur-2xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </motion.div>
    </div>
  );
};

const Flavors = () => {
  const flavors = [
    {
      title: "Yuzu Spatial",
      desc: "L'acidité électrique du yuzu japonais mariée à la douceur de la menthe fraîche.",
      color: "bg-gradient-to-br from-yellow-400 to-green-500",
      align: "right"
    },
    {
      title: "Baies Cosmiques",
      desc: "Un vortex de framboises bleues, mûres sauvages et une pointe d'hibiscus.",
      color: "bg-gradient-to-br from-purple-500 to-indigo-600",
      align: "left"
    },
    {
      title: "Nectar Solaire",
      desc: "La chaleur de la mangue écrasée fusionnée avec l'étincelle du fruit de la passion.",
      color: "bg-gradient-to-br from-orange-400 to-red-500",
      align: "right"
    }
  ];

  return (
    <section className="relative bg-zenpop-bg py-20 min-h-[300vh]">
      <div className="sticky top-0 h-32 flex items-center justify-center z-10 bg-zenpop-bg/80 backdrop-blur-md pointer-events-none">
        <h2 className="text-4xl md:text-5xl font-display text-white">Explorez les dimensions</h2>
      </div>

      <div className="relative z-0">
        {flavors.map((flavor, index) => (
          <FlavorCard key={index} {...flavor} />
        ))}
      </div>
    </section>
  );
};

export default Flavors;
