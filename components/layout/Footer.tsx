
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2D3436] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <p className="text-sm opacity-50 uppercase tracking-widest mb-2 font-medium">© 2024 Bonsai Zen Artisans</p>
          <p className="text-[10px] opacity-30 italic">Crafted with patience and presence.</p>
        </div>
        
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold opacity-60">
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Care Guide</a>
          <a href="#" className="hover:text-[#D4AF37] transition-colors">Shipping</a>
        </div>

        <div className="flex items-center gap-2">
           <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
             <span className="font-serif font-bold text-lg text-white">B</span>
           </div>
           <span className="font-serif font-bold text-lg tracking-tight">BONSAI ZEN</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
