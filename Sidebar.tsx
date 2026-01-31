import React from 'react';
import { useApp } from '@/contexts/AppContext';

const translations = {
  ru: {
    menu: 'Меню',
    cart: 'Корзина',
    favorites: 'Избранное',
    profile: 'Профиль',
    settings: 'Настройки',
    support: 'Поддержка',
  },
  en: {
    menu: 'Menu',
    cart: 'Cart',
    favorites: 'Favorites',
    profile: 'Profile',
    settings: 'Settings',
    support: 'Support',
  },
};

export const Sidebar: React.FC = () => {
  const { language, currentPage, setCurrentPage, cart } = useApp();
  const t = translations[language];

  const navItems = [
    { id: 'menu', icon: '🍔', label: t.menu },
    { id: 'cart', icon: '🛒', label: t.cart },
    { id: 'favorites', icon: '❤️', label: t.favorites },
    { id: 'profile', icon: '👤', label: t.profile },
    { id: 'settings', icon: '⚙️', label: t.settings },
    { id: 'support', icon: '💬', label: t.support },
  ];

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-gray-800 shadow-xl z-20 flex flex-col">
      <div className="p-6 border-b dark:border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center text-2xl">
            🍕
          </div>
          <div>
            <h1 className="font-bold text-lg dark:text-white">FoodExpress</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">{language === 'ru' ? 'Доставка еды' : 'Food Delivery'}</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-gray-200'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
                {item.id === 'cart' && cartCount > 0 && (
                  <span className="ml-auto bg-white text-orange-500 text-xs font-bold px-2 py-1 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t dark:border-gray-700">
        <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
          {language === 'ru' ? '© 2024 FoodExpress' : '© 2024 FoodExpress'}
        </div>
      </div>
    </div>
  );
};
