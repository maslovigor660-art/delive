export type Language = 'ru' | 'en';

export type Theme = 'light' | 'dark';

export type PaymentMethod = 'qr' | 'card' | null;

export interface User {
  name: string;
  email: string;
  avatar: string;
  address: string;
  phone: string;
}

export interface MenuItem {
  id: number;
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  price: number;
  category: string;
  image: string;
  isPopular?: boolean;
  ingredients: { ru: string; en: string };
  calories: number;
  weight: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface SupportMessage {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
  isTyping?: boolean;
}

export interface Settings {
  language: Language;
  theme: Theme;
  notifications: boolean;
  sound: boolean;
}
