
import React from 'react';

const bonsaiVarieties = [
  {
    name: "Juniper Bonsai",
    category: "Evergreen",
    image: "https://images.unsplash.com/photo-1615794799010-49687e006646?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8SnVuaXBlciUyMEJvbnNhaXxlbnwwfHwwfHx8MA%3D%3D",
    description: "Rugged and resilient, known for its dramatic deadwood and twisting trunk."
  },
  {
    name: "Japanese Maple",
    category: "Deciduous",
    image: "https://media.istockphoto.com/id/151519239/photo/bonsai-of-maple-acer-palmatum.webp?a=1&b=1&s=612x612&w=0&k=20&c=LTBkjmext4vxCFM_kYKpB7QFHd1-79zLKIS4GapF_jk=",
    description: "Celebrated for its delicate, star-shaped leaves and vibrant autumn colors."
  },
  {
    name: "Ficus Retusa",
    category: "Tropical",
    image: "https://images.unsplash.com/photo-1647458922984-da91c2c3ddec?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8RmljdXMlMjBSZXR1c2ElMjBib25zYWl8ZW58MHx8MHx8fDA%3D",
    description: "An excellent choice for beginners with its striking aerial roots and glossy leaves."
  },
  {
    name: "Chinese Elm",
    category: "Semi-Evergreen",
    image: "https://images.unsplash.com/photo-1632161286972-03d84c0972e3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U2VtaS1FdmVyZ3JlZW4lMjBib25zYWl8ZW58MHx8MHx8fDA%3D",
    description: "Features a beautiful branching pattern and small, perfectly scaled leaves."
  },
  {
    name: "Satsuki Azalea",
    category: "Flowering",
    image: "https://images.unsplash.com/photo-1598880940080-ff9a29891b85?auto=format&fit=crop&q=80&w=600",
    description: "Produces breathtaking blooms in late spring, a masterpiece of floral color."
  },
  {
    name: "Jade Bonsai",
    category: "Succulent",
    image: "https://images.unsplash.com/photo-1702662724668-87f26687ff11?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8SmFkZSUyMEJvbnNhaXxlbnwwfHwwfHx8MA%3D%3D",
    description: "A symbol of luck and prosperity with thick trunks and water-storing leaves."
  }
];

const Plants: React.FC = () => {
  return (
    <section id="plants" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[#2D3436] mb-4">Our Curated Collection</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Selected with expertise, each tree is a unique masterpiece ready to grace your sanctuary.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {bonsaiVarieties.map((plant, index) => (
            <div key={index} className="group relative bg-[#FDFCF0] rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-[#2D5A27]/5">
              <div className="h-72 overflow-hidden">
                <img 
                  src={plant.image} 
                  alt={plant.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-8">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold mb-2 block">{plant.category}</span>
                <h3 className="text-2xl font-serif text-[#2D5A27] mb-3">{plant.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {plant.description}
                </p>
                <button className="text-[#2D5A27] font-semibold text-sm flex items-center gap-2 group/btn">
                  View Details 
                  <span className="w-6 h-[1px] bg-[#2D5A27] group-hover/btn:w-10 transition-all duration-300"></span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plants;
