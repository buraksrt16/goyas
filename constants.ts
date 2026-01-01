import { Category, MenuItem, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { name: 'Ana Sayfa', href: '#hero' },
  { name: 'Menü & Lezzetler', href: '#menu' },
  { name: 'Goya Falcısı', href: '#fortune' }, // New Section
  { name: 'AI Barista', href: '#ai-barista' },
  { name: 'İletişim', href: '#contact' },
];

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: 'c1',
    name: 'Goya İmza Latte',
    description: 'Ev yapımı fıstık ezmesi, espresso ve yulaf sütü ile.',
    price: 140,
    category: Category.COFFEE,
    isSignature: true,
    image: 'https://picsum.photos/400/400?random=1',
    flavorProfile: { body: 4, acidity: 2, sweetness: 5 }
  },
  {
    id: 'c2',
    name: 'Cold Brew Tonic',
    description: '24 saat demlenmiş soğuk kahve, premium tonik ve biberiye.',
    price: 130,
    category: Category.COFFEE,
    image: 'https://picsum.photos/400/400?random=2',
    flavorProfile: { body: 2, acidity: 5, sweetness: 2 }
  },
  {
    id: 'c3',
    name: 'Matcha Seremonisi',
    description: 'Seremoniyel sınıf matcha, sıcak su veya süt seçeneğiyle.',
    price: 150,
    category: Category.COFFEE,
    image: 'https://picsum.photos/400/400?random=3',
    flavorProfile: { body: 3, acidity: 1, sweetness: 3 }
  },
  {
    id: 'c4',
    name: 'V60 Pour Over',
    description: 'Etiyopya çekirdekleri, çiçeksi notalar ve temiz içim.',
    price: 120,
    category: Category.COFFEE,
    image: 'https://picsum.photos/400/400?random=10',
    flavorProfile: { body: 2, acidity: 5, sweetness: 3 }
  },
  
  // BAKERY
  {
    id: 'b1',
    name: 'Ekşi Mayalı Kruvasan',
    description: 'Tamamen doğal tereyağı ile günlük hazırlanan çıtır lezzet.',
    price: 95,
    category: Category.BAKERY,
    image: 'https://picsum.photos/400/400?random=4'
  },
  {
    id: 'b2',
    name: 'İncirli Cevizli Tart',
    description: 'Mevsim incirleri ve kavrulmuş ceviz ile.',
    price: 110,
    category: Category.BAKERY,
    isSignature: true,
    image: 'https://picsum.photos/400/400?random=5'
  },

  // BREAKFAST
  {
    id: 'br1',
    name: 'Orman Meyveli Yulaf Kasesi',
    description: 'Badem sütünde pişmiş yulaf, taze orman meyveleri ve chia.',
    price: 180,
    category: Category.BREAKFAST,
    image: 'https://picsum.photos/400/400?random=6'
  },
  {
    id: 'br2',
    name: 'Avokado & Poşe Yumurta',
    description: 'Kızarmış ekşi maya ekmek üzeri avokado mash ve organik yumurta.',
    price: 240,
    category: Category.BREAKFAST,
    image: 'https://picsum.photos/400/400?random=7'
  },

  // DESSERT
  {
    id: 'd1',
    name: 'San Sebastian Cheesecake',
    description: 'İçi akışkan, üzeri karamelize. Goya usulü.',
    price: 160,
    category: Category.DESSERT,
    image: 'https://picsum.photos/400/400?random=8'
  },
  {
    id: 'd2',
    name: 'Vegan Brownie',
    description: 'Belçika çikolatası ve hurma ile tatlandırılmış şekersiz lezzet.',
    price: 135,
    category: Category.DESSERT,
    image: 'https://picsum.photos/400/400?random=9'
  }
];

export const HERO_IMAGE = "https://picsum.photos/1920/1080?grayscale&blur=2"; 

// Audio tracks for Ambience Player
export const AMBIENCE_TRACKS = [
  { name: 'Yağmurlu Orman', url: 'https://cdn.pixabay.com/download/audio/2021/09/06/audio_0314486665.mp3?filename=forest-rain-19854.mp3' },
  { name: 'Kafe Caz', url: 'https://cdn.pixabay.com/download/audio/2022/11/22/audio_febc508520.mp3?filename=jazz-hop-125010.mp3' },
  { name: 'Ateş Sesi', url: 'https://cdn.pixabay.com/download/audio/2021/08/09/audio_a4632e297f.mp3?filename=fire-crackling-18940.mp3' }
];
