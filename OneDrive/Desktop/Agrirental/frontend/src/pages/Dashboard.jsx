import { useStore } from '../store/useStore';
import { Navigate } from 'react-router-dom';
import { Calendar, Package, Settings, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Dashboard = () => {
  const { user, bookings, savedEquipments, equipmentList } = useStore();
  const savedItems = equipmentList.filter(eq => savedEquipments.includes(eq.id));
  const { t } = useTranslation();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{t('dashboard.welcome', { name: user.name })}</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          {t('dashboard.overview', { role: user.role })}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <DashboardCard icon={<Calendar />} title={t('dashboard.activeBookings')} value={bookings.length || 0} color="bg-blue-500" />
        <DashboardCard icon={<Package />} title={t('dashboard.savedEquipment')} value={savedEquipments.length} color="bg-primary-500" />
        <DashboardCard icon={<CreditCard />} title={t('dashboard.totalSpent')} value="₹35,000" color="bg-amber-500" />
        <DashboardCard icon={<Settings />} title={t('dashboard.profileStatus')} value="Verified" color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-6">{t('dashboard.recentBookings')}</h2>
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <p className="text-slate-500">No recent bookings yet.</p>
            ) : (
              bookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <img src={booking.equipment.image} alt={booking.equipment.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h3 className="font-bold">{booking.equipment.name}</h3>
                      <p className="text-sm text-slate-500">{booking.startDate} to {booking.endDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary-600 dark:text-primary-400">₹{booking.totalPrice}</div>
                    <div className="text-xs font-medium px-2 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 rounded-lg mt-1 inline-block">
                      {t('dashboard.confirmed')}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl">
          <h2 className="text-xl font-bold mb-6">{t('dashboard.savedEquipment')}</h2>
          <div className="space-y-4">
            {savedItems.length === 0 ? (
              <p className="text-slate-500">No saved equipment yet.</p>
            ) : (
              savedItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <h4 className="font-bold line-clamp-1">{item.name}</h4>
                    <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">₹{item.price} / day</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

const DashboardCard = ({ icon, title, value, color }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-card p-6 rounded-3xl flex items-center gap-4"
  >
    <div className={`${color} text-white p-4 rounded-2xl shadow-lg`}>
      {icon}
    </div>
    <div>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </motion.div>
);

export default Dashboard;
