
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 px-6 bg-white border-t border-[#FDFCF0]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20">
        <div className="flex-1 space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#2D5A27] rounded-xl flex items-center justify-center text-white">
               <span className="font-serif font-bold text-2xl">B</span>
            </div>
            <h2 className="text-3xl font-serif font-bold tracking-tight text-[#2D5A27]">BONSAI ZEN</h2>
          </div>
          
          <p className="text-gray-500 text-lg leading-relaxed max-w-md">
            Dedicated to the art of miniature trees. Visit our private sanctuary by appointment to view our full collection.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-[#FDFCF0] flex items-center justify-center text-[#2D5A27] group-hover:bg-[#2D5A27] group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <span className="text-gray-600">812 Zen Way, Kyoto District, Oregonia</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-[#FDFCF0] flex items-center justify-center text-[#2D5A27] group-hover:bg-[#2D5A27] group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              </div>
              <span className="text-gray-600">+1 (800) ZEN-TREE</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-[#FDFCF0] flex items-center justify-center text-[#2D5A27] group-hover:bg-[#2D5A27] group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <span className="text-gray-600">hello@bonsaizen.art</span>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-[#FDFCF0] p-12 rounded-3xl border border-[#D4AF37]/20 flex flex-col justify-center items-center text-center">
          <h3 className="text-2xl font-serif text-[#2D5A27] mb-6">Stay Connected</h3>
          <p className="text-gray-500 mb-8">Follow our pruning journey and get daily zen tips.</p>
          <div className="flex gap-6">
            {['Instagram', 'Facebook', 'Pinterest', 'YouTube'].map((social) => (
              <a key={social} href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#2D5A27] shadow-sm hover:shadow-md hover:bg-[#D4AF37] hover:text-white transition-all">
                <span className="sr-only">{social}</span>
                <div className="w-5 h-5 bg-current rounded-sm"></div>
              </a>
            ))}
          </div>
          <div className="mt-12 pt-12 border-t border-[#D4AF37]/10 w-full">
            <p className="text-xs text-[#D4AF37] font-bold uppercase tracking-widest mb-4">Office Hours</p>
            <p className="text-sm text-gray-500">Mon - Fri: 10:00 AM - 6:00 PM</p>
            <p className="text-sm text-gray-500">Sat - Sun: 11:00 AM - 4:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
