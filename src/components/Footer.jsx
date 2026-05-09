import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-[#050810] py-20 px-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-1/2 bg-zenpop-primary/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-display font-black mb-8 text-white">
            Prêt à <span className="text-transparent bg-clip-text bg-gradient-to-r from-zenpop-primary to-zenpop-secondary">pétiller</span> ?
          </h2>
          <button className="px-10 py-5 bg-gradient-to-r from-zenpop-primary to-zenpop-secondary text-white rounded-full font-bold text-xl hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(59,130,246,0.4)]">
            Commander maintenant
          </button>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-left border-t border-white/10 pt-16">
          <div>
            <h4 className="font-bold mb-4">Produits</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Tous les parfums</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Abonnement</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Éditions limitées</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">À propos</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Notre histoire</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ingrédients</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Durabilité</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Aide</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Livraison</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Social</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">TikTok</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} ZenPop. Tous droits réservés.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Confidentialité</a>
            <a href="#" className="hover:text-white">Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
