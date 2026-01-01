import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/MenuSection';
import AiBarista from './components/AiBarista';
import FortuneTeller from './components/FortuneTeller';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import AmbiencePlayer from './components/AmbiencePlayer';
import { CartItem, MenuItem } from './types';

function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    alert("Siparişiniz alındı! Teşekkür ederiz. (Demo)");
    setCart([]);
    setIsCartOpen(false);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-gold-500 selection:text-white pb-20 md:pb-0 relative">
      <Navbar 
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      <main>
        <Hero />
        <About />
        <MenuSection onAddToCart={addToCart} />
        <FortuneTeller />
        <AiBarista onAddToCart={addToCart} />
      </main>
      <Footer />
      
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />
      
      <AmbiencePlayer />
    </div>
  );
}

export default App;