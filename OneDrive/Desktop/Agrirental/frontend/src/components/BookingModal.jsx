import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Smartphone, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

const BookingModal = ({ isOpen, onClose, equipment }) => {
  const { t } = useTranslation();
  const { user, addBooking, showNotification } = useStore();
  const navigate = useNavigate();

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  if (!isOpen || !equipment) return null;

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
    return diffDays > 0 ? diffDays : 1;
  };

  const days = calculateDays();
  const totalPrice = days * equipment.price;

  const handleBooking = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (!startDate || !endDate) {
      alert('Please select start and end dates');
      return;
    }

    addBooking({
      id: Date.now(),
      equipment,
      startDate,
      endDate,
      totalPrice,
      paymentMethod,
      status: 'Confirmed'
    });
    
    showNotification('Booking confirmed successfully!');
    onClose();
    navigate('/dashboard');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800"
        >
          <div className="p-6 flex justify-between items-center border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-xl font-bold">{t('booking.bookEquipment', 'Book Equipment')}</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6">
            <div className="flex gap-4 mb-6">
              <img src={equipment.image} alt={equipment.name} className="w-24 h-24 object-cover rounded-xl" />
              <div>
                <h3 className="font-bold text-lg">{equipment.name}</h3>
                <p className="text-primary-600 font-medium">₹{equipment.price} {t('equipment.day')}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-2">{t('booking.startDate', 'Start Date')}</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input 
                    type="date" 
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">{t('booking.endDate', 'End Date')}</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input 
                    type="date" 
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500" 
                  />
                </div>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Payment Method</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${paymentMethod === 'cod' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-primary-300'}`}>
                  <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="h-5 w-5 text-primary-600 focus:ring-primary-500" />
                  <span className={`font-bold text-sm ${paymentMethod === 'cod' ? 'text-primary-700 dark:text-primary-300' : 'text-slate-600 dark:text-slate-400'}`}>Cash on Delivery</span>
                </label>
                <label className={`flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-colors ${paymentMethod === 'upi' ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-slate-200 dark:border-slate-700 hover:border-primary-300'}`}>
                  <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="h-5 w-5 text-primary-600 focus:ring-primary-500" />
                  <div className="flex items-center gap-1.5">
                    <Smartphone className={`h-4 w-4 ${paymentMethod === 'upi' ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400'}`} />
                    <span className={`font-bold text-sm ${paymentMethod === 'upi' ? 'text-primary-700 dark:text-primary-300' : 'text-slate-600 dark:text-slate-400'}`}>UPI</span>
                  </div>
                </label>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl mb-6">
              {equipment.isSurging && (
                <div className="mb-3 text-xs font-semibold text-orange-600 dark:text-orange-400 bg-orange-100 dark:bg-orange-900/30 p-2 rounded-lg flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" /> 
                  Includes +{equipment.surgePercentage}% Peak Season Adjustment
                </div>
              )}
              <div className="flex justify-between mb-2">
                <span className="text-slate-500">₹{equipment.price} x {days} {t('booking.days', 'days')}</span>
                <span className="font-medium">₹{totalPrice}</span>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-700 my-2 pt-2 flex justify-between font-bold">
                <span>{t('booking.totalPrice', 'Total Price')}</span>
                <span className="text-primary-600 text-xl">₹{totalPrice}</span>
              </div>
            </div>

            <div className="flex gap-4">
              <button onClick={onClose} className="flex-1 py-3 px-4 border border-slate-200 dark:border-slate-700 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-800">
                {t('booking.cancel', 'Cancel')}
              </button>
              <button onClick={handleBooking} className="flex-1 py-3 px-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold shadow-lg shadow-primary-500/30">
                {t('booking.confirmBooking', 'Confirm Booking')}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BookingModal;
