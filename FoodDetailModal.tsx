import React from 'react';
import { MenuItem } from '@/types';
import { useApp } from '@/contexts/AppContext';

interface FoodDetailModalProps {
  item: MenuItem;
  onClose: () => void;
}

const translations = {
  ru: {
    ingredients: 'Состав',
    nutritionalValue: 'Пищевая ценность',
    calories: 'Ккал',
    weight: 'Вес',
    addToCart: 'В корзину',
    close: 'Закрыть',
    g: 'г',
  },
  en: {
    ingredients: 'Ingredients',
    nutritionalValue: 'Nutritional Value',
    calories: 'Kcal',
    weight: 'Weight',
    addToCart: 'Add to Cart',
    close: 'Close',
    g: 'g',
  },
};

export const FoodDetailModal: React.FC<FoodDetailModalProps> = ({ item, onClose }) => {
  const { language, addToCart } = useApp();
  const t = translations[language];

  const formatPrice = (price: number) => {
    return language === 'ru' ? `${price} ₽` : `$${(price / 90).toFixed(2)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl relative animate-fade-in-up" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/80 dark:bg-gray-700/80 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-600 transition-colors backdrop-blur-md"
        >
          ✕
        </button>
        
        <div className="relative h-64">
          <img 
            src={item.image} 
            alt={item.name[language]} 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 pt-20">
            <h2 className="text-3xl font-bold text-white mb-1">{item.name[language]}</h2>
            <p className="text-white/80">{item.category}</p>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="text-3xl font-bold text-orange-500">{formatPrice(item.price)}</div>
            <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex flex-col items-center bg-gray-100 dark:bg-gray-700 p-2 rounded-xl min-w-[70px]">
                <span className="font-bold text-gray-800 dark:text-white">{item.calories}</span>
                <span className="text-xs">{t.calories}</span>
              </div>
              <div className="flex flex-col items-center bg-gray-100 dark:bg-gray-700 p-2 rounded-xl min-w-[70px]">
                <span className="font-bold text-gray-800 dark:text-white">{item.weight} {t.g}</span>
                <span className="text-xs">{t.weight}</span>
              </div>
            </div>
          </div>

          <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
            {item.description[language]}
          </p>

          <div className="mb-8">
            <h3 className="font-bold text-lg mb-2 dark:text-white">{t.ingredients}</h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
              {item.ingredients[language]}
            </p>
          </div>

          <button
            onClick={() => {
              addToCart(item);
              onClose();
            }}
            className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl font-bold text-lg hover:opacity-90 transition-opacity shadow-lg shadow-orange-500/30"
          >
            {t.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
};
