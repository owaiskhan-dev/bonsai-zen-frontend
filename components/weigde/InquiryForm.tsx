
import React from 'react';
import Button from '../shares/Button';

const InquiryForm: React.FC = () => {
  return (
    <section id="inquiry" className="py-24 px-6 bg-[#2D5A27] text-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Tailored Consultation</h2>
          <p className="text-zen-cream/70">Allow us to help you find or maintain your perfect miniature companion.</p>
        </div>

        <form className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/5 p-10 rounded-3xl backdrop-blur-sm border border-white/10">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-semibold opacity-70">Full Name *</label>
            <input 
              required
              type="text" 
              placeholder="John Doe"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-semibold opacity-70">Phone Number *</label>
            <input 
              required
              type="tel" 
              placeholder="+1 (555) 000-0000"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-semibold opacity-70">Email Address (Optional)</label>
            <input 
              type="email" 
              placeholder="john@example.com"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-semibold opacity-70">Bonsai Type</label>
            <select className="w-full bg-[#2D5A27] border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none">
              <option>Juniper</option>
              <option>Ficus</option>
              <option>Japanese Maple</option>
              <option>Pine</option>
              <option>Azalea</option>
              <option>Jade</option>
              <option>Not Sure / Other</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-semibold opacity-70">Plant Size Preference</label>
            <select className="w-full bg-[#2D5A27] border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none">
              <option>Shohin (up to 20cm)</option>
              <option>Kifu (20cm - 40cm)</option>
              <option>Chuhin (40cm - 60cm)</option>
              <option>Omono (over 60cm)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest font-semibold opacity-70">Budget Range</label>
            <select className="w-full bg-[#2D5A27] border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none">
              <option>$100 - $500</option>
              <option>$500 - $2,000</option>
              <option>$2,000 - $5,000</option>
              <option>$5,000+</option>
            </select>
          </div>

          <div className="md:col-span-2 space-y-2">
            <label className="text-xs uppercase tracking-widest font-semibold opacity-70">Message or Care Questions</label>
            <textarea 
              rows={4}
              placeholder="Tell us about your space or any specific care questions..."
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
            ></textarea>
          </div>

          <div className="md:col-span-2 pt-4">
            <Button type="submit" variant="gold" className="w-full md:w-auto">
              Submit Inquiry
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default InquiryForm;
