import React from 'react';
import { Instagram, MapPin, Clock, Phone, Twitter, Facebook } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-goya-950 text-stone-400 py-16 border-t border-goya-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif text-stone-100 font-bold tracking-widest">GOYA</h3>
            <p className="text-sm leading-relaxed max-w-xs">
              Kendine has, doğa dostu ve butik bir deneyim. 
              Kahvenin en yeşil hali.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition-colors bg-goya-900 p-2 rounded-full hover:bg-goya-800">
                <Instagram size={20} />
              </a>
               <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition-colors bg-goya-900 p-2 rounded-full hover:bg-goya-800">
                <Twitter size={20} />
              </a>
               <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold-500 transition-colors bg-goya-900 p-2 rounded-full hover:bg-goya-800">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-stone-100 font-bold uppercase tracking-wider text-sm">İletişim</h4>
            <div className="flex items-start space-x-3">
              <MapPin size={18} className="mt-1 text-goya-500" />
              <p className="text-sm">Bağdat Caddesi No: 402<br/>Kadıköy, İstanbul</p>
            </div>
            <div className="flex items-center space-x-3">
              <Phone size={18} className="text-goya-500" />
              <p className="text-sm cursor-pointer hover:text-gold-500 transition-colors">+90 216 123 45 67</p>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-stone-100 font-bold uppercase tracking-wider text-sm">Çalışma Saatleri</h4>
            <div className="flex items-start space-x-3">
              <Clock size={18} className="mt-1 text-goya-500" />
              <div className="text-sm space-y-1">
                <p><span className="text-stone-200">Hafta İçi:</span> 08:00 - 23:00</p>
                <p><span className="text-stone-200">Hafta Sonu:</span> 09:00 - 00:00</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-goya-900 mt-12 pt-8 text-center text-xs text-goya-700">
          &copy; {new Date().getFullYear()} Goya Coffee Co. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
};

export default Footer;