import React from 'react';
import { useApp } from '@/contexts/AppContext';

const translations = {
  ru: {
    title: 'Настройки',
    language: 'Язык',
    theme: 'Тема',
    light: 'Светлая',
    dark: 'Тёмная',
    notifications: 'Уведомления',
    sound: 'Звук',
    on: 'Вкл',
    off: 'Выкл',
    ruLang: 'Русский',
    enLang: 'Английский',
  },
  en: {
    title: 'Settings',
    language: 'Language',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    notifications: 'Notifications',
    sound: 'Sound',
    on: 'On',
    off: 'Off',
    ruLang: 'Russian',
    enLang: 'English',
  },
};

export const SettingsPage: React.FC = () => {
  const { language, setLanguage, theme, setTheme, settings, updateSettings } = useApp();
  const t = translations[language];

  const toggleLanguage = () => {
    setLanguage(language === 'ru' ? 'en' : 'ru');
    updateSettings({ language: language === 'ru' ? 'en' : 'ru' });
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    updateSettings({ theme: newTheme });
  };

  const toggleNotifications = () => {
    updateSettings({ notifications: !settings.notifications });
  };

  const toggleSound = () => {
    updateSettings({ sound: !settings.sound });
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">{t.title}</h2>
      
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md max-w-2xl space-y-6">
        <div className="flex items-center justify-between py-3 border-b dark:border-gray-700">
          <div>
            <p className="font-medium dark:text-white">{t.language}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {language === 'ru' ? t.ruLang : t.enLang}
            </p>
          </div>
          <button
            onClick={toggleLanguage}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            {language === 'ru' ? 'EN' : 'RU'}
          </button>
        </div>

        <div className="flex items-center justify-between py-3 border-b dark:border-gray-700">
          <div>
            <p className="font-medium dark:text-white">{t.theme}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {theme === 'light' ? t.light : t.dark}
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors dark:text-white"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>

        <div className="flex items-center justify-between py-3 border-b dark:border-gray-700">
          <div>
            <p className="font-medium dark:text-white">{t.notifications}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {settings.notifications ? t.on : t.off}
            </p>
          </div>
          <button
            onClick={toggleNotifications}
            className={`w-14 h-8 rounded-full transition-colors ${
              settings.notifications ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full transition-transform ${
                settings.notifications ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between py-3">
          <div>
            <p className="font-medium dark:text-white">{t.sound}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {settings.sound ? t.on : t.off}
            </p>
          </div>
          <button
            onClick={toggleSound}
            className={`w-14 h-8 rounded-full transition-colors ${
              settings.sound ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <div
              className={`w-6 h-6 bg-white rounded-full transition-transform ${
                settings.sound ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
