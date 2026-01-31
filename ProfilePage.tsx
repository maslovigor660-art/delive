import React, { useState, useRef } from 'react';
import { useApp } from '@/contexts/AppContext';

const translations = {
  ru: {
    title: 'Профиль',
    name: 'Имя',
    email: 'Email',
    phone: 'Телефон',
    address: 'Адрес доставки',
    edit: 'Редактировать',
    save: 'Сохранить',
    cancel: 'Отмена',
    changePhoto: 'Сменить фото',
    avatarPlaceholder: 'Аватар',
  },
  en: {
    title: 'Profile',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    address: 'Delivery Address',
    edit: 'Edit',
    save: 'Save',
    cancel: 'Cancel',
    changePhoto: 'Change Photo',
    avatarPlaceholder: 'Avatar',
  },
};

export const ProfilePage: React.FC = () => {
  const { language, user, setUser } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const t = translations[language];

  const handleSave = () => {
    setUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">{t.title}</h2>
      
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md max-w-2xl">
        <div className="flex items-center gap-6 mb-6">
          <div className="relative">
            <img
              src={formData.avatar}
              alt={t.avatarPlaceholder}
              className="w-24 h-24 rounded-full object-cover border-4 border-orange-500"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm hover:bg-orange-600 transition-colors"
            >
              📷
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
          </div>
          <div>
            <h3 className="text-xl font-bold dark:text-white">{formData.name}</h3>
            <p className="text-gray-500 dark:text-gray-400">{formData.email}</p>
          </div>
        </div>

        <div className="space-y-4">
          {isEditing ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t.name}</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t.email}</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t.phone}</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full px-4 py-2 rounded-xl border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">{t.address}</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  rows={2}
                  className="w-full px-4 py-2 rounded-xl border dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSave}
                  className="flex-1 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                >
                  {t.save}
                </button>
                <button
                  onClick={handleCancel}
                  className="flex-1 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                >
                  {t.cancel}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between items-center py-3 border-b dark:border-gray-700">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.name}</p>
                  <p className="font-medium dark:text-white">{formData.name}</p>
                </div>
              </div>
              <div className="flex justify-between items-center py-3 border-b dark:border-gray-700">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.email}</p>
                  <p className="font-medium dark:text-white">{formData.email}</p>
                </div>
              </div>
              <div className="flex justify-between items-center py-3 border-b dark:border-gray-700">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.phone}</p>
                  <p className="font-medium dark:text-white">{formData.phone}</p>
                </div>
              </div>
              <div className="flex justify-between items-center py-3">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.address}</p>
                  <p className="font-medium dark:text-white">{formData.address}</p>
                </div>
              </div>
              <button
                onClick={() => setIsEditing(true)}
                className="w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors mt-4"
              >
                {t.edit}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
