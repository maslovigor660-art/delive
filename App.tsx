import { AppProvider, useApp } from '@/contexts/AppContext';
import { Sidebar } from '@/components/Sidebar';
import { MenuPage } from '@/components/MenuPage';
import { CartPage } from '@/components/CartPage';
import { FavoritesPage } from '@/components/FavoritesPage';
import { ProfilePage } from '@/components/ProfilePage';
import { SettingsPage } from '@/components/SettingsPage';
import { SupportPage } from '@/components/SupportPage';

const translations = {
  ru: {
    appName: 'Доставка Еды',
  },
  en: {
    appName: 'Food Delivery',
  },
};

const MainContent: React.FC = () => {
  const { currentPage, language, theme } = useApp();
  const t = translations[language];

  const renderPage = () => {
    switch (currentPage) {
      case 'menu':
        return <MenuPage />;
      case 'cart':
        return <CartPage />;
      case 'favorites':
        return <FavoritesPage />;
      case 'profile':
        return <ProfilePage />;
      case 'settings':
        return <SettingsPage />;
      case 'support':
        return <SupportPage />;
      default:
        return <MenuPage />;
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <Sidebar />
      <main className="ml-64 min-h-screen">
        <div className="p-6">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg mb-6">
            <h1 className="text-3xl font-bold">{t.appName}</h1>
            <p className="opacity-90 mt-1">
              {language === 'ru' 
                ? 'Быстрая доставка вкусной еды к вашему дому' 
                : 'Fast delivery of delicious food to your home'}
            </p>
          </div>
          {renderPage()}
        </div>
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export { App };
