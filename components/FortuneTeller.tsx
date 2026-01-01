import React, { useState } from 'react';
import { getCoffeeFortune } from '../services/geminiService';
import { FortuneResponse } from '../types';
import { Sparkles, Moon, Sun, Loader2 } from 'lucide-react';

const FortuneTeller: React.FC = () => {
  const [fortune, setFortune] = useState<FortuneResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleReadFortune = async () => {
    setLoading(true);
    setFortune(null);
    try {
      // Simulate a ritual delay for effect
      await new Promise(resolve => setTimeout(resolve, 1500)); 
      const result = await getCoffeeFortune();
      setFortune(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="fortune" className="py-24 bg-goya-50 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-10 right-10 opacity-10 text-goya-900">
             <Moon size={120} />
        </div>
        <div className="absolute bottom-10 left-10 opacity-10 text-gold-500">
             <Sun size={120} />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 bg-goya-100 px-4 py-1 rounded-full mb-6 border border-goya-200">
                <Sparkles className="w-4 h-4 text-goya-600" />
                <span className="text-xs font-bold tracking-widest uppercase text-goya-600">Goya Mistik</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif text-goya-900 mb-6">Dijital Kahve Falı</h2>
            <p className="text-stone-600 text-lg mb-10 max-w-2xl mx-auto">
                Kahve sadece bir içecek değil, bir ritüeldir. Goya'nın mistik algoritması, 
                doğanın enerjisiyle bugünkü şansını yorumlasın.
            </p>

            {!fortune && (
                <button 
                    onClick={handleReadFortune}
                    disabled={loading}
                    className="relative group px-10 py-4 bg-goya-900 text-stone-100 font-serif text-xl rounded-full overflow-hidden shadow-xl hover:shadow-2xl transition-all disabled:opacity-70 disabled:cursor-wait"
                >
                    <span className="relative z-10 flex items-center gap-3">
                        {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                        {loading ? 'Fincan Okunuyor...' : 'Niyet Et ve Falına Bak'}
                    </span>
                    <div className="absolute inset-0 bg-gold-500 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                </button>
            )}

            {fortune && (
                <div className="max-w-xl mx-auto bg-white p-10 rounded-2xl shadow-2xl border border-stone-100 animate-fade-in-up relative">
                     <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-gold-500 text-goya-900 p-3 rounded-full shadow-lg">
                        <Sparkles size={32} />
                     </div>
                     
                     <h3 className="text-2xl font-serif font-bold text-goya-800 mt-4 mb-6">Fincanında Gördüklerimiz</h3>
                     
                     <p className="text-lg text-stone-600 italic leading-relaxed mb-8">
                        "{fortune.fortune}"
                     </p>

                     <div className="border-t border-stone-100 pt-6">
                        <span className="text-xs font-bold uppercase tracking-widest text-goya-400 block mb-2">Günün Şans Sembolü</span>
                        <span className="text-xl font-bold text-goya-900">{fortune.luckyItem}</span>
                     </div>
                     
                     <button 
                        onClick={() => setFortune(null)}
                        className="mt-8 text-sm text-goya-500 hover:text-goya-900 underline underline-offset-4"
                     >
                        Yeni bir niyet tut
                     </button>
                </div>
            )}
        </div>
    </section>
  );
};

export default FortuneTeller;