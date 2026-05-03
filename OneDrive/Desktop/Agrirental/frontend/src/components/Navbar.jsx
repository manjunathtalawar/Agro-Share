import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Sun, Moon, Tractor, User, Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Navbar = () => {
  const { isDarkMode, toggleDarkMode, user, logout } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <nav className="sticky top-0 z-50 glass-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Tractor className="h-8 w-8 text-primary-500" />
              <span className="font-bold text-xl tracking-tight text-primary-600 dark:text-primary-400">
                AgroShare
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {location.pathname !== '/' && (
              <Link to="/equipment" className="hover:text-primary-500 font-medium transition-colors">{t('navbar.equipment')}</Link>
            )}
            {user?.role === 'owner' && (
              <Link to="/add-equipment" className="hover:text-primary-500 font-medium transition-colors text-primary-600 dark:text-primary-400">List Equipment</Link>
            )}
            
            <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 rounded-lg px-2 py-1 border border-slate-200 dark:border-slate-700">
              <Globe className="h-4 w-4 text-slate-500" />
              <select onChange={changeLanguage} value={i18n.language} className="bg-transparent text-sm font-medium focus:outline-none dark:text-white cursor-pointer dark:bg-slate-800">
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
                <option value="te">తెలుగు (Telugu)</option>
              </select>
            </div>
            
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            
            {user && (
              <div className="flex items-center gap-4">
                <Link to="/dashboard" className="flex items-center gap-2 hover:text-primary-500 transition-colors">
                  <User className="h-5 w-5" />
                  <span className="font-medium">{user.name}</span>
                </Link>
                <button onClick={logout} className="text-sm font-medium text-red-500 hover:text-red-600">
                  {t('navbar.logout')}
                </button>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t dark:border-slate-800 bg-white dark:bg-slate-900">
          {location.pathname !== '/' && (
            <Link to="/equipment" className="block px-3 py-2 rounded-md font-medium hover:bg-slate-100 dark:hover:bg-slate-800">{t('navbar.equipment')}</Link>
          )}
          {user?.role === 'owner' && (
            <Link to="/add-equipment" className="block px-3 py-2 rounded-md font-medium text-primary-600 hover:bg-slate-100 dark:hover:bg-slate-800">List Equipment</Link>
          )}
          <div className="px-3 py-2 flex items-center gap-2">
            <Globe className="h-5 w-5 text-slate-500" />
            <select onChange={changeLanguage} value={i18n.language} className="bg-slate-50 dark:bg-slate-800 text-sm font-medium focus:outline-none dark:text-white cursor-pointer w-full p-2 border border-slate-200 dark:border-slate-700 rounded-md">
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>
          <button onClick={toggleDarkMode} className="w-full text-left px-3 py-2 rounded-md font-medium hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2">
            {isDarkMode ? <><Sun className="h-5 w-5" /> {t('navbar.lightMode')}</> : <><Moon className="h-5 w-5" /> {t('navbar.darkMode')}</>}
          </button>
          {user && (
            <>
              <Link to="/dashboard" className="block px-3 py-2 rounded-md font-medium hover:bg-slate-100 dark:hover:bg-slate-800">{t('navbar.dashboard')}</Link>
              <button onClick={logout} className="w-full text-left px-3 py-2 rounded-md font-medium text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800">{t('navbar.logout')}</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
