import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category, MenuItem } from '../types';
import { Plus } from 'lucide-react';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

const FlavorBar: React.FC<{ label: string; value: number }> = ({ label, value }) => (
  <div className="flex items-center gap-2 text-[10px] w-full">
    <span className="w-12 font-bold text-goya-400 uppercase tracking-wider">{label}</span>
    <div className="flex-1 flex gap-0.5 h-1.5">
      {[1, 2, 3, 4, 5].map((step) => (
        <div 
          key={step} 
          className={`flex-1 rounded-sm ${step <= value ? 'bg-gold-500' : 'bg-stone-200'}`}
        />
      ))}
    </div>
  </div>
);

const MenuSection: React.FC<MenuSectionProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.COFFEE);

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-goya-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-goya-600 text-sm uppercase tracking-widest font-bold">Lezzetlerimiz</span>
          <h2 className="text-4xl md:text-5xl font-serif text-goya-900 mt-3">Goya Menü</h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {Object.values(Category).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-goya-900 text-stone-100 shadow-lg scale-105'
                  : 'bg-white text-goya-800 border border-goya-200 hover:bg-goya-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {filteredItems.map((item) => (
            <div key={item.id} className="group relative bg-white p-6 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-4 md:gap-6 items-start border-l-4 border-transparent hover:border-gold-500">
              <div className="w-full sm:w-32 h-32 flex-shrink-0 overflow-hidden rounded-md bg-stone-200 relative">
                 <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                 {item.isSignature && (
                      <span className="absolute top-2 left-2 text-[10px] bg-gold-500 text-white px-2 py-0.5 rounded-full font-bold shadow-sm">İMZA</span>
                 )}
              </div>
              <div className="flex-1 w-full">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-serif font-bold text-goya-900 group-hover:text-goya-600 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-lg font-bold text-goya-700">{item.price}₺</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed mb-4">{item.description}</p>
                
                {/* Flavor Radar for Coffee Items */}
                {item.flavorProfile && (
                  <div className="mb-4 space-y-1.5 p-3 bg-stone-50 rounded-md border border-stone-100">
                    <FlavorBar label="Gövde" value={item.flavorProfile.body} />
                    <FlavorBar label="Asidite" value={item.flavorProfile.acidity} />
                    <FlavorBar label="Tatlılık" value={item.flavorProfile.sweetness} />
                  </div>
                )}
                
                <button 
                  onClick={() => onAddToCart(item)}
                  className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-500 hover:text-goya-900 transition-colors mt-auto"
                >
                  <span className="bg-gold-500/10 p-1 rounded-full group-hover:bg-gold-500 group-hover:text-white transition-colors">
                    <Plus size={14} />
                  </span>
                  Sepete Ekle
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;