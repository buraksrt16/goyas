import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose, items, onRemoveItem, onCheckout }) => {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-stone-50 z-[70] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-stone-200 bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-goya-600" />
            <h2 className="text-xl font-serif font-bold text-goya-900">Sepetim ({items.length})</h2>
          </div>
          <button onClick={onClose} className="text-stone-400 hover:text-goya-900 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <div className="w-16 h-16 bg-stone-200 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-8 h-8 text-stone-400" />
              </div>
              <p className="text-stone-500 font-medium">Sepetinizde ürün bulunmuyor.</p>
              <button 
                onClick={onClose}
                className="text-goya-600 hover:text-goya-800 font-bold text-sm underline underline-offset-4"
              >
                Menüyü İncele
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4 bg-white p-3 rounded-lg shadow-sm border border-stone-100 animate-fade-in">
                <div className="w-20 h-20 rounded-md overflow-hidden bg-stone-100 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-goya-900 text-sm">{item.name}</h4>
                    <p className="text-stone-500 text-xs">{item.quantity} x {item.price}₺</p>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-goya-700">{item.price * item.quantity}₺</span>
                    <button 
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-400 hover:text-red-600 transition-colors p-1"
                      title="Kaldır"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 bg-white border-t border-stone-200">
            <div className="flex justify-between items-center mb-6">
              <span className="text-stone-500 font-medium">Toplam Tutar</span>
              <span className="text-2xl font-serif font-bold text-goya-900">{total}₺</span>
            </div>
            <button 
              onClick={onCheckout}
              className="w-full bg-goya-900 text-stone-100 py-4 rounded-sm font-bold tracking-widest hover:bg-goya-800 transition-colors flex items-center justify-center gap-2 group"
            >
              SİPARİŞİ TAMAMLA
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;