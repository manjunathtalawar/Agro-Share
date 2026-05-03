import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Upload, Tractor, DollarSign, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const AddEquipment = () => {
  const { addEquipment, user } = useStore();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: '',
    type: 'Tractor',
    price: '',
    address: '',
    image: '/images/tractor_mahindra.png' // Default placeholder image
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newEquipment = {
      id: Date.now(),
      name: formData.name,
      type: formData.type,
      price: Number(formData.price),
      rating: 5.0, // New items start with 5 stars
      location: [51.5 + (Math.random() * 0.1), -0.1 + (Math.random() * 0.1)], // Random mock location nearby
      address: Number(formData.address) || 1, // Store miles/km
      image: formData.image
    };

    addEquipment(newEquipment);
    navigate('/equipment');
  };

  if (!user || user.role !== 'owner') {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <div className="text-center p-8 glass-card rounded-3xl max-w-md">
          <Tractor className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Only registered equipment owners can list new machinery.</p>
          <button onClick={() => navigate('/login', { state: { from: '/add-equipment' } })} className="bg-primary-500 text-white px-6 py-2 rounded-xl">Go to Login</button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 rounded-3xl"
      >
        <div className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">List Your Equipment</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-2">Add your agricultural machinery to the platform and start earning.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">Equipment Name</label>
              <div className="relative">
                <Tractor className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input 
                  type="text" 
                  name="name"
                  required 
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-primary-500" 
                  placeholder="e.g. John Deere 5000" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select 
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="Tractor">Tractor</option>
                <option value="Harvester">Harvester</option>
                <option value="Baler">Baler</option>
                <option value="Plough">Plough</option>
                <option value="Seeder">Seeder</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Base Price Per Day (₹)</label>
              <p className="text-xs text-slate-500 mb-2">AI may automatically increase this price by up to +15% during peak seasons.</p>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input 
                  type="number" 
                  name="price"
                  min="0"
                  required 
                  value={formData.price}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-primary-500" 
                  placeholder="3500" 
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Distance (Miles Away)</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input 
                  type="number" 
                  name="address"
                  min="1"
                  required 
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full pl-10 pr-3 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-primary-500" 
                  placeholder="5" 
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Equipment Image</label>
            <label className="block border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center bg-slate-50/50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer group overflow-hidden relative">
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              {formData.image !== '/images/tractor_mahindra.png' ? (
                <img src={formData.image} alt="Preview" className="mx-auto max-h-32 object-contain rounded-xl" />
              ) : (
                <>
                  <Upload className="h-10 w-10 text-slate-400 mx-auto mb-3 group-hover:text-primary-500 transition-colors" />
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Click to upload an image</p>
                  <p className="text-xs text-slate-500 mt-1">PNG, JPG up to 5MB</p>
                </>
              )}
            </label>
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800">
            <button 
              type="submit" 
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold text-lg py-4 rounded-xl shadow-lg shadow-primary-500/30 transition-all hover:-translate-y-1"
            >
              List Equipment
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default AddEquipment;
