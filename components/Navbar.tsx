import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';
import { Menu, X, Coffee, ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-goya-900/95 backdrop-blur-md py-4 shadow-xl' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className={`text-3xl font-serif font-bold tracking-widest flex items-center gap-2 ${scrolled ? 'text-stone-100' : 'text-stone-100'}`}>
          <Coffee className="w-8 h-8 text-gold-500" />
          GOYA
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm uppercase tracking-wider font-medium transition-colors hover:text-gold-500 ${scrolled ? 'text-stone-200' : 'text-stone-100'}`}
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onOpenCart}
            className="group relative bg-gold-500 text-goya-900 px-5 py-2 rounded-full text-sm font-bold hover:bg-stone-100 transition-colors flex items-center gap-2"
          >
            <span>Sipariş Ver</span>
            {cartCount > 0 && (
              <span className="flex items-center justify-center bg-goya-900 text-white text-[10px] w-5 h-5 rounded-full absolute -top-1 -right-1 border-2 border-gold-500">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={onOpenCart} className="relative text-stone-100">
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold-500 text-goya-900 text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button
            className="text-stone-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-goya-900 border-t border-goya-800 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 max-h-96' : 'opacity-0 max-h-0 overflow-hidden'}`}>
        <div className="flex flex-col p-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-stone-200 hover:text-gold-500 font-serif text-lg text-center"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;