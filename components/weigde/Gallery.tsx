
import React from 'react';

const galleryImages = [
  "https://images.unsplash.com/photo-1676182123614-3e1f67fd38f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Qm9uc2FpJTIwWmVuJTIwZ2FsbGVyeXxlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&q=80&w=600",
  "https://images.unsplash.com/photo-1641412722397-3be359096577?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fEJvbnNhaSUyMFplbiUyMGdhbGxlcnl8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1690854055909-6300c9f3012a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fEJvbnNhaSUyMFplbiUyMGdhbGxlcnl8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1738887510228-9d7e16bfb01a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fEJvbnNhaSUyMFplbiUyMGdhbGxlcnl8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1765379568697-2cac2959e17a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fEJvbnNhaSUyMFplbiUyMGdhbGxlcnl8ZW58MHx8MHx8fDA%3D"
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 px-6 bg-[#FDFCF0]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#2D3436] mb-4">Zen Moments</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Capturing the silent beauty of our finest specimens in their natural element.</p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-2xl group cursor-pointer relative shadow-lg">
              <img 
                src={src} 
                alt={`Bonsai Zen Gallery ${index + 1}`} 
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-xs uppercase tracking-[0.3em] font-medium border border-white/30 px-6 py-2 rounded-full">View Artwork</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
