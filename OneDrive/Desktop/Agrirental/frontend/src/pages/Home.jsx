import { motion } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, MapPin, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=2072&auto=format&fit=crop" 
            alt="Farming background" 
            className="w-full h-full object-cover brightness-50 dark:brightness-40"
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary-500/20 text-primary-300 backdrop-blur-sm border border-primary-500/30 mb-6 font-medium tracking-wide">
              {t('home.revolutionizing')}
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              {t('home.rentSmart')} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                {t('home.farmSmart')}
              </span>
            </h1>
            <p className="text-xl text-slate-200 mb-10 max-w-2xl mx-auto">
              {t('home.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/equipment" className="bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 flex items-center justify-center gap-2 shadow-xl shadow-primary-500/30">
                {t('home.explore')} <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/login" className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md px-8 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 flex items-center justify-center">
                {t('home.getStarted')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.whyChoose')}</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">{t('home.seamlessExp')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<MapPin className="h-8 w-8 text-primary-500" />}
              title={t('home.locationBased')}
              description={t('home.locationDesc')}
              delay={0.1}
            />
            <FeatureCard 
              icon={<ShieldCheck className="h-8 w-8 text-primary-500" />}
              title={t('home.secureBookings')}
              description={t('home.secureDesc')}
              delay={0.2}
            />
            <FeatureCard 
              icon={<TrendingUp className="h-8 w-8 text-primary-500" />}
              title={t('home.smartPricing', 'Smart Pricing')}
              description={t('home.smartPricingDesc', 'AI-driven dynamic pricing adjusts to seasonal demand so you get fair rates all year round.')}
              delay={0.3}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="glass-card p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300"
  >
    <div className="bg-primary-100 dark:bg-primary-900/30 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
  </motion.div>
);

export default Home;
