import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';
import { MENU_ITEMS } from '@/data/menuItems';

const translations = {
  ru: {
    searchPlaceholder: 'Поиск блюд...',
    addToCart: 'В корзину',
    popular: 'Популярное',
    all: 'Все',
    pizza: 'Пицца',
    burger: 'Бургеры',
    sushi: 'Суши',
    pasta: 'Паста',
    soup: 'Супы',
    salad: 'Салаты',
    fastFood: 'Фаст-фуд',
    meat: 'Мясо',
    dessert: 'Десерты',
  },
  en: {
    searchPlaceholder: 'Search dishes...',
    addToCart: 'Add to Cart',
    popular: 'Popular',
    all: 'All',
    pizza: 'Pizza',
    burger: 'Burgers',
    sushi: 'Sushi',
    pasta: 'Pasta',
    soup: 'Soups',
    salad: 'Salads',
    fastFood: 'Fast Food',
    meat: 'Meat',
    dessert: 'Desserts',
  },
};

import { FoodDetailModal } from '@/components/FoodDetailModal';
import { MenuItem } from '@/types';

export const MenuPage: React.FC = () => {
  const { language, addToCart, toggleFavorite, favorites } = useApp();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const t = translations[language];

  const categories = ['all', 'pizza', 'burger', 'sushi', 'pasta', 'soup', 'salad', 'fast-food', 'meat', 'dessert'];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesSearch = item.name[language].toLowerCase().includes(search.toLowerCase()) ||
                          item.description[language].toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === 'all' || item.category === category;
    return matchesSearch && matchesCategory;
  });

  const formatPrice = (price: number) => {
    return language === 'ru' ? `${price} ₽` : `$${(price / 90).toFixed(2)}`;
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-4 dark:text-white">{t.popular}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MENU_ITEMS.filter(item => item.isPopular).map((item) => (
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
                  className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-lg transition-all ${
                    favorites.includes(item.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/80 hover:bg-white'
                  }`}
                >
                  {favorites.includes(item.id) ? '❤️' : '🤍'}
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
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder={t.searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              category === cat
                ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {t[cat as keyof typeof t] || cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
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
                className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-lg transition-all ${
                  favorites.includes(item.id)
                    ? 'bg-red-500 text-white'
                    : 'bg-white/80 hover:bg-white'
                }`}
              >
                {favorites.includes(item.id) ? '❤️' : '🤍'}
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
