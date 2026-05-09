import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Zap, Leaf } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay: index * 0.2 }}
    className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300 group max-w-md"
  >
    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zenpop-primary to-zenpop-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
      <Icon className="w-7 h-7 text-white" />
    </div>
    <h3 className="text-2xl font-display mb-4">{title}</h3>
    <p className="text-gray-400 leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const Benefits = () => {
  const features = [
    {
      icon: Zap,
      title: "Énergie pure",
      description: "Infusé avec du thé vert matcha et du guarana pour un boost d'énergie naturel et durable sans le crash du café."
    },
    {
      icon: Leaf,
      title: "100% Organique",
      description: "Brassé artisanalement avec des ingrédients certifiés biologiques. Sans additifs, sans conservateurs, juste la nature."
    },
    {
      icon: Sparkles,
      title: "Microbiome heureux",
      description: "Rempli de probiotiques vivants et d'acides organiques pour soutenir votre digestion et votre système immunitaire."
    }
  ];

  return (
    <section className="py-32 px-4 bg-zenpop-bg relative z-10 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Left Column: Text Content */}
        <div className="flex flex-col justify-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h2 className="text-5xl md:text-7xl font-display mb-6 leading-tight">Au-delà du <br/><span className="text-zenpop-primary">rafraîchissement.</span></h2>
            <p className="text-xl text-gray-400">
              Chaque gorgée de ZenPop est conçue pour revitaliser votre corps et apaiser votre esprit.
            </p>
          </motion.div>

          <div className="space-y-6">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} index={index} />
            ))}
          </div>
        </div>

        {/* Right Column: Empty space for the 3D Can to float into */}
        <div className="hidden lg:block relative">
           {/* The global Can will float over this area */}
        </div>

      </div>
    </section>
  );
};

export default Benefits;
