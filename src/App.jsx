import React, { useEffect } from 'react';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Flavors from './components/Flavors';
import Footer from './components/Footer';

function App() {
  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="bg-zenpop-bg min-h-screen text-white selection:bg-zenpop-primary selection:text-white overflow-hidden">
      <Hero />
      <Benefits />
      <Flavors />
      <Footer />
    </div>
  );
}

export default App;
