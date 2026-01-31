import React, { useState } from 'react';
import { useApp } from '@/contexts/AppContext';

const translations = {
  ru: {
    title: 'Корзина',
    empty: 'Корзина пуста',
    emptyDesc: 'Добавьте блюда в корзину',
    total: 'Итого',
    checkout: 'Оформить заказ',
    clear: 'Очистить',
    selectPayment: 'Выберите способ оплаты',
    qrCode: 'QR-код',
    card: 'Банковская карта',
    orderSuccess: 'Заказ успешно оформлен!',
    orderSuccessDesc: 'Ваш заказ будет доставлен в течение 30 минут',
  },
  en: {
    title: 'Cart',
    empty: 'Cart is empty',
    emptyDesc: 'Add dishes to your cart',
    total: 'Total',
    checkout: 'Checkout',
    clear: 'Clear',
    selectPayment: 'Select payment method',
    qrCode: 'QR Code',
    card: 'Bank Card',
    orderSuccess: 'Order placed successfully!',
    orderSuccessDesc: 'Your order will be delivered within 30 minutes',
  },
};

export const CartPage: React.FC = () => {
  const { language, cart, removeFromCart, updateQuantity, clearCart, paymentMethod, setPaymentMethod } = useApp();
  const [showSuccess, setShowSuccess] = useState(false);
  const t = translations[language];

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const formatPrice = (price: number) => {
    return language === 'ru' ? `${price} ₽` : `$${(price / 90).toFixed(2)}`;
  };

  const handleCheckout = () => {
    if (!paymentMethod) {
      alert(language === 'ru' ? 'Выберите способ оплаты' : 'Select payment method');
      return;
    }
    setShowSuccess(true);
    setTimeout(() => {
      clearCart();
      setPaymentMethod(null);
      setShowSuccess(false);
    }, 3000);
  };

  if (showSuccess) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[60vh]">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 text-center shadow-2xl max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl">✅</span>
          </div>
          <h2 className="text-2xl font-bold mb-2 dark:text-white">{t.orderSuccess}</h2>
          <p className="text-gray-500 dark:text-gray-400">{t.orderSuccessDesc}</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-2xl font-bold mb-2 dark:text-white">{t.empty}</h2>
          <p className="text-gray-500 dark:text-gray-400">{t.emptyDesc}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">{t.title}</h2>
      
      <div className="space-y-4 mb-6">
        {cart.map((item) => (
          <div key={item.id} className="bg-white dark:bg-gray-800 rounded-2xl p-4 flex gap-4 shadow-md">
            <img src={item.image} alt={item.name[language]} className="w-20 h-20 rounded-xl object-cover" />
            <div className="flex-1">
              <h3 className="font-bold dark:text-white">{item.name[language]}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{item.weight}г</p>
              <p className="text-orange-500 font-bold">{formatPrice(item.price)}</p>
              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                  className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  −
                </button>
                <span className="font-bold dark:text-white">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  +
                </button>
              </div>
            </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 hover:text-red-600 self-start"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-6">
        <h3 className="font-bold mb-4 dark:text-white">{t.selectPayment}</h3>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setPaymentMethod('qr')}
            className={`p-4 rounded-xl border-2 transition-all ${
              paymentMethod === 'qr'
                ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                : 'border-gray-200 dark:border-gray-600 hover:border-orange-300'
            }`}
          >
            <div className="text-3xl mb-2">📱</div>
            <div className="font-medium dark:text-white">{t.qrCode}</div>
          </button>
          <button
            onClick={() => setPaymentMethod('card')}
            className={`p-4 rounded-xl border-2 transition-all ${
              paymentMethod === 'card'
                ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                : 'border-gray-200 dark:border-gray-600 hover:border-orange-300'
            }`}
          >
            <div className="text-3xl mb-2">💳</div>
            <div className="font-medium dark:text-white">{t.card}</div>
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md">
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-600 dark:text-gray-300">{t.total}:</span>
          <span className="text-2xl font-bold text-orange-500">{formatPrice(total)}</span>
        </div>
        <div className="flex gap-3">
          <button
            onClick={clearCart}
            className="flex-1 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            {t.clear}
          </button>
          <button
            onClick={handleCheckout}
            className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            {t.checkout}
          </button>
        </div>
      </div>
    </div>
  );
};
