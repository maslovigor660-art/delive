import React from 'react';
import { useApp } from '@/contexts/AppContext';
import { MENU_ITEMS } from '@/data/menuItems';

const translations = {
  ru: {
    title: 'Избранное',
    empty: 'Нет избранных блюд',
    emptyDesc: 'Добавьте блюда в избранное',
    addToCart: 'В корзину',
  },
  en: {
    title: 'Favorites',
    empty: 'No favorite dishes',
    emptyDesc: 'Add dishes to your favorites',
    addToCart: 'Add to Cart',
  },
};

import { useState } from 'react';
import { FoodDetailModal } from '@/components/FoodDetailModal';
import { MenuItem } from '@/types';

export const FavoritesPage: React.FC = () => {
  const { language, favorites, toggleFavorite, addToCart } = useApp();
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const t = translations[language];

  const favoriteItems = MENU_ITEMS.filter((item) => favorites.includes(item.id));

  const formatPrice = (price: number) => {
    return language === 'ru' ? `${price} ₽` : `$${(price / 90).toFixed(2)}`;
  };

  if (favoriteItems.length === 0) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-6xl mb-4">💔</div>
          <h2 className="text-2xl font-bold mb-2 dark:text-white">{t.empty}</h2>
          <p className="text-gray-500 dark:text-gray-400">{t.emptyDesc}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">{t.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favoriteItems.map((item) => (
          <div 
            key={item.id} 
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
            onClick={() => setSelectedItem(item)}
          >
            <div className="relative">
              <img src={item.image} alt={item.name[language]} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(item.id);
                }}
                className="absolute top-3 right-3 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center text-lg hover:bg-red-600 transition-colors"
              >
                ❤️
              </button>
              <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-sm">
                {item.weight}г
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-lg dark:text-white">{item.name[language]}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 line-clamp-2">{item.description[language]}</p>
              <div className="flex items-center justify-between">
                <span className="font-bold text-orange-500 text-xl">{formatPrice(item.price)}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(item);
                  }}
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  {t.addToCart}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <FoodDetailModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </div>
  );
};
