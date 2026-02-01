
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 bg-[#FDFCF0]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#2D5A27]/5 rounded-full -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1649610503292-148c0e1dd109?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Qm9uc2FpJTIwQXJ0aXN0JTIwUHJ1bmluZ3xlbnwwfHwwfHx8MA%3D%3D" 
            alt="Bonsai Artist Pruning" 
            className="rounded-2xl shadow-2xl w-full aspect-[4/5] object-cover"
          />
          <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-xl shadow-xl max-w-xs border-l-4 border-[#D4AF37]">
            <p className="italic text-[#2D5A27] font-serif text-lg">
              "Patience is the gardener's greatest tool."
            </p>
          </div>
        </div>
        
        <div className="space-y-8">
          <div className="inline-block px-4 py-1 bg-[#2D5A27]/10 text-[#2D5A27] rounded-full text-xs font-bold uppercase tracking-widest">
            Our Philosophy
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[#2D3436] leading-tight">
            The Miniature <br />Mirror of Nature
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            Bonsai is not just a plant; it is a living sculpture that reflects the grand majesty of ancient forests within the palm of your hand. Originating over a thousand years ago, this art form teaches us the virtues of discipline and slow growth.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
            <div>
              <h4 className="font-serif text-xl text-[#2D5A27] mb-2">Patience</h4>
              <p className="text-sm text-gray-500">Every branch is a decade of decision, carefully guided to reach its ultimate aesthetic potential.</p>
            </div>
            <div>
              <h4 className="font-serif text-xl text-[#2D5A27] mb-2">Aesthetics</h4>
              <p className="text-sm text-gray-500">Wabi-sabi principles guide our designs, finding beauty in imperfection and the natural passage of time.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
