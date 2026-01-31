import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, Theme, PaymentMethod, User, CartItem, Settings, MenuItem } from '@/types';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  user: User;
  setUser: (user: User) => void;
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  favorites: number[];
  toggleFavorite: (id: number) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  settings: Settings;
  updateSettings: (settings: Partial<Settings>) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_USER: User = {
  name: 'Иван Петров',
  email: 'ivan@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan',
  address: 'ул. Ленина, д. 15, кв. 42',
  phone: '+7 (999) 123-45-67',
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ru');
  const [theme, setTheme] = useState<Theme>('light');
  const [user, setUser] = useState<User>(DEFAULT_USER);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [currentPage, setCurrentPage] = useState<string>('menu');
  const [settings, setSettings] = useState<Settings>({
    language: 'ru',
    theme: 'light',
    notifications: true,
    sound: true,
  });

  useEffect(() => {
    const savedSettings = localStorage.getItem('foodAppSettings');
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setSettings(parsed);
      setLanguage(parsed.language);
      setTheme(parsed.theme);
    }

    const savedUser = localStorage.getItem('foodAppUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedCart = localStorage.getItem('foodAppCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    const savedFavorites = localStorage.getItem('foodAppFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    const savedPayment = localStorage.getItem('foodAppPayment');
    if (savedPayment) {
      setPaymentMethod(savedPayment as PaymentMethod);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('foodAppSettings', JSON.stringify({ language, theme, notifications: settings.notifications, sound: settings.sound }));
  }, [language, theme, settings]);

  useEffect(() => {
    localStorage.setItem('foodAppUser', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('foodAppCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('foodAppFavorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    if (paymentMethod) {
      localStorage.setItem('foodAppPayment', paymentMethod);
    }
  }, [paymentMethod]);

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: number, quantity: number) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const updateSettings = (newSettings: Partial<Settings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
    if (newSettings.language) setLanguage(newSettings.language);
    if (newSettings.theme) setTheme(newSettings.theme);
  };

  const value: AppContextType = {
    language,
    setLanguage,
    theme,
    setTheme,
    user,
    setUser,
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    favorites,
    toggleFavorite,
    paymentMethod,
    setPaymentMethod,
    settings,
    updateSettings,
    currentPage,
    setCurrentPage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
