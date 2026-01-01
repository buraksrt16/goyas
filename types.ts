export enum Category {
  COFFEE = 'Kahve & İçecekler',
  BAKERY = 'Fırından',
  BREAKFAST = 'Kahvaltı & Brunch',
  DESSERT = 'Tatlılar'
}

export interface FlavorProfile {
  body: number; // 1-5
  acidity: number; // 1-5
  sweetness: number; // 1-5
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image?: string;
  isSignature?: boolean;
  flavorProfile?: FlavorProfile; // Optional, mostly for coffees
}

export interface NavLink {
  name: string;
  href: string;
}

export interface BaristaResponse {
  recommendation: string;
  reasoning: string;
  moodMatch: string;
}

export interface FortuneResponse {
  fortune: string;
  luckyItem: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}