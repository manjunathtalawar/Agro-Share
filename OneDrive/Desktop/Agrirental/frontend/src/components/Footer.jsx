import { Tractor } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Tractor className="h-6 w-6 text-primary-500" />
            <span className="font-bold text-lg text-primary-600 dark:text-primary-400">
              AgroShare
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {t('footer.rights')}
          </p>
          <div className="flex space-x-6 text-sm font-medium text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-primary-500 transition-colors">{t('footer.privacy')}</a>
            <a href="#" className="hover:text-primary-500 transition-colors">{t('footer.terms')}</a>
            <a href="#" className="hover:text-primary-500 transition-colors">{t('footer.contact')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
