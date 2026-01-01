import React from 'react';
import { Leaf, Award, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-stone-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Grid */}
          <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop" 
              alt="Coffee Detail" 
              className="w-full h-64 object-cover rounded-sm mt-12 shadow-lg"
            />
            <img 
              src="https://images.unsplash.com/photo-1509368445867-073aa50631f4?q=80&w=1000&auto=format&fit=crop" 
              alt="Interior" 
              className="w-full h-64 object-cover rounded-sm shadow-lg"
            />
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="flex items-center gap-2 text-goya-600 mb-2">
              <span className="h-px w-12 bg-goya-600"></span>
              <span className="text-sm uppercase tracking-widest font-bold">Hikayemiz</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-goya-900 leading-tight">
              Şehrin İçinde, <br/>
              <span className="italic text-gold-500">Doğanın Ritminde.</span>
            </h2>
            <p className="text-stone-600 leading-relaxed text-lg">
              Goya, sadece bir kahve dükkanı değil; karmaşadan uzaklaşmak isteyenler için bir sığınak. 
              İspanyolca'da "anda olma hissi"ni çağrıştıran Goya, her yudumda sizi şimdiki zamana davet ediyor.
            </p>
            <p className="text-stone-600 leading-relaxed">
              Yeşilin her tonunu barındıran iç mekanımızda, sürdürülebilir tarımla elde edilmiş çekirdekleri 
              ustalıkla işliyoruz. Mutfağımızdan çıkan her lezzet, mevsimin en taze ürünleriyle, 
              katkı maddesi kullanılmadan hazırlanır.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
              <div className="flex flex-col items-center text-center p-4 bg-white shadow-sm rounded-sm">
                <Leaf className="w-8 h-8 text-goya-500 mb-3" />
                <h4 className="font-serif font-bold text-goya-800">Organik</h4>
                <p className="text-sm text-stone-500">Doğal ve yerel malzemeler</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white shadow-sm rounded-sm">
                <Award className="w-8 h-8 text-goya-500 mb-3" />
                <h4 className="font-serif font-bold text-goya-800">Nitelikli</h4>
                <p className="text-sm text-stone-500">SCA puanlı çekirdekler</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-white shadow-sm rounded-sm">
                <Heart className="w-8 h-8 text-goya-500 mb-3" />
                <h4 className="font-serif font-bold text-goya-800">Tutku</h4>
                <p className="text-sm text-stone-500">Sevgiyle hazırlanan lezzetler</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;