
import React from 'react';
import Button from '../shares/Button';

const Home: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&q=80&w=2000" 
          alt="Ancient Bonsai Tree" 
          className="w-full h-full object-cover filter brightness-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#FDFCF0]"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <span className="inline-block mb-6 text-[#D4AF37] font-medium tracking-[0.4em] text-sm uppercase">
          The Art of Living Patience
        </span>
        <h1 className="text-6xl md:text-9xl font-serif text-white mb-8 leading-[0.9] tracking-tight">
          BONSAI <span className="italic">ZEN</span>
        </h1>
        <p className="text-lg md:text-2xl text-white/90 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
          Experience the ancient Japanese art of miniature tree styling. 
          A harmonious blend of nature, patience, and meticulous care.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#plants">
            <Button variant="primary">Explore Collection</Button>
          </a>
          <a href="#inquiry">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-[#2D5A27]">
              Inquire Now
            </Button>
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-60">
        <span className="text-[10px] uppercase tracking-widest text-[#2D5A27] font-semibold">Scroll</span>
        <div className="w-[1px] h-12 bg-[#2D5A27]"></div>
      </div>
    </section>
  );
};

export default Home;
