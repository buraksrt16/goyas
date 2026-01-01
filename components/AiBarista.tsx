import React, { useState } from 'react';
import { getBaristaRecommendation } from '../services/geminiService';
import { BaristaResponse, MenuItem } from '../types';
import { MENU_ITEMS } from '../constants';
import { Sparkles, Loader2, RefreshCw, ShoppingBag } from 'lucide-react';

interface AiBaristaProps {
  onAddToCart: (item: MenuItem) => void;
}

const AiBarista: React.FC<AiBaristaProps> = ({ onAddToCart }) => {
  const [mood, setMood] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<BaristaResponse | null>(null);
  const [suggestedProduct, setSuggestedProduct] = useState<MenuItem | null>(null);

  const handleAskBarista = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mood.trim()) return;

    setLoading(true);
    setSuggestion(null);
    setSuggestedProduct(null);
    
    try {
      const result = await getBaristaRecommendation(mood);
      setSuggestion(result);
      
      // Try to match string recommendation to actual product object
      const product = MENU_ITEMS.find(item => 
        item.name.toLowerCase() === result.recommendation.toLowerCase() || 
        result.recommendation.toLowerCase().includes(item.name.toLowerCase())
      );
      if (product) {
        setSuggestedProduct(product);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-barista" className="py-24 bg-goya-900 text-stone-100 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-goya-800 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl opacity-30 translate-x-1/3 translate-y-1/3"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-goya-800/50 px-4 py-1 rounded-full mb-6 border border-goya-700">
            <Sparkles className="w-4 h-4 text-gold-500" />
            <span className="text-xs font-bold tracking-widest uppercase text-gold-500">Yapay Zeka Destekli</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-6">Goya Asistanı</h2>
          <p className="text-stone-300 text-lg mb-10 leading-relaxed">
            Kararsız mı kaldınız? Bugün nasıl hissettiğinizi söyleyin, yapay zeka baristamız 
            size özel, ruh halinize en uygun Goya lezzetini önersin.
          </p>

          <form onSubmit={handleAskBarista} className="mb-12 relative max-w-xl mx-auto">
            <input
              type="text"
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              placeholder="Örn: Yağmurlu havada biraz melankolik hissediyorum..."
              className="w-full px-6 py-4 rounded-full bg-goya-800/80 border border-goya-700 text-stone-100 placeholder-goya-400 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent shadow-xl backdrop-blur-sm transition-all text-center md:text-left"
            />
            <button
              type="submit"
              disabled={loading || !mood}
              className="mt-4 md:mt-0 md:absolute md:right-2 md:top-2 px-8 py-2 md:py-2 bg-gold-500 text-goya-900 font-bold rounded-full hover:bg-stone-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto h-10 md:h-auto flex items-center justify-center"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Bana Öner'}
            </button>
          </form>

          {/* Result Card */}
          {suggestion && (
            <div className="bg-stone-100 text-goya-900 p-8 rounded-2xl shadow-2xl max-w-lg mx-auto animate-fade-in border-4 border-gold-500/20 transform hover:scale-105 transition-transform duration-300">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-goya-100 text-goya-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {suggestion.moodMatch}
                </span>
                <button 
                  onClick={() => setSuggestion(null)} 
                  className="text-goya-400 hover:text-goya-900 transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
              <h3 className="text-3xl font-serif font-bold text-goya-900 mb-3">{suggestion.recommendation}</h3>
              <div className="h-1 w-20 bg-gold-500 mb-4 rounded-full"></div>
              <p className="text-goya-700 text-lg leading-relaxed italic mb-6">
                "{suggestion.reasoning}"
              </p>
              
              {suggestedProduct && (
                <button 
                  onClick={() => onAddToCart(suggestedProduct)}
                  className="w-full bg-goya-900 text-stone-100 py-3 rounded-md font-bold hover:bg-goya-800 transition-colors flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={18} />
                  Bunu Sipariş Ver ({suggestedProduct.price}₺)
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AiBarista;