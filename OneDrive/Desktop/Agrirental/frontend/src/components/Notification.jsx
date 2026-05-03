import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

const Notification = () => {
  const { notification } = useStore();

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -50, scale: 0.3 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl glass-card border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90"
        >
          {notification.type === 'success' ? (
            <CheckCircle className="h-6 w-6 text-green-500" />
          ) : (
            <XCircle className="h-6 w-6 text-red-500" />
          )}
          <p className="font-bold text-slate-800 dark:text-white">{notification.message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Notification;
