import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MessageCircle, Tractor, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FloatingMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { icon: <MessageCircle className="w-5 h-5" />, label: 'Support', onClick: () => alert('Support Chat coming soon!'), color: 'bg-blue-500' },
    { icon: <Tractor className="w-5 h-5" />, label: 'Add Equipment', onClick: () => navigate('/add-equipment'), color: 'bg-green-500' },
    { icon: <Search className="w-5 h-5" />, label: 'Browse', onClick: () => navigate('/equipment'), color: 'bg-amber-500' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="flex flex-col gap-3 mb-4 items-end"
          >
            {menuItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.8 }}
                transition={{ delay: (menuItems.length - 1 - index) * 0.05, type: 'spring', stiffness: 300, damping: 20 }}
                className="flex items-center gap-3 cursor-pointer group"
                onClick={() => {
                  item.onClick();
                  setIsOpen(false);
                }}
              >
                <span className="bg-white dark:bg-slate-800 text-slate-800 dark:text-white px-3 py-1.5 rounded-xl shadow-lg border border-slate-100 dark:border-slate-700 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
                  {item.label}
                </span>
                <button
                  className={`p-3.5 rounded-full text-white shadow-lg shadow-black/10 hover:scale-110 transition-transform ${item.color}`}
                >
                  {item.icon}
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggleMenu}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-full flex items-center justify-center text-white shadow-xl shadow-primary-500/40 relative overflow-hidden group"
      >
        <motion.div
          animate={{ rotate: isOpen ? 135 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
        >
          <Plus className="w-8 h-8" />
        </motion.div>
        
        {/* Subtle continuous pulse when closed */}
        {!isOpen && (
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full border-2 border-white/30"
          />
        )}
      </motion.button>
    </div>
  );
};

export default FloatingMenu;
