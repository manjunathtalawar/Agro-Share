import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Search, Filter, Map as MapIcon, Grid, Star, MapPin, Heart, PhoneCall, TrendingUp, Navigation } from 'lucide-react';
import L from 'leaflet';
import { useTranslation } from 'react-i18next';
import BookingModal from '../components/BookingModal';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import VoiceSearchButton from '../components/VoiceSearchButton';

// Fix for default marker icon in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png'
});

// Mock data moved to useStore

const MapUpdater = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
    if (center) {
      map.flyTo(center, 13);
    }
  }, [center, map]);
  return null;
};

const EquipmentListings = () => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'
  const [mapCenter, setMapCenter] = useState([51.505, -0.09]); // Default London to match mock data
  const [userLocation, setUserLocation] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ type: 'All', maxPrice: 15000, sort: 'none' });
  const { t } = useTranslation();
  const { user, equipmentList, savedEquipments, toggleSavedEquipment, simulatedMonth, setSimulatedMonth } = useStore();
  const navigate = useNavigate();

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const loc = [position.coords.latitude, position.coords.longitude];
          setMapCenter(loc);
          setUserLocation(loc);
        },
        (error) => {
          console.error("Error getting location:", error);
          alert(t('equipment.locationError') || "Could not get your location. Please check browser permissions.");
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleBookClick = (item) => {
    if (!user) {
      navigate('/login');
    } else {
      setSelectedEquipment(item);
    }
  };

  const uniqueTypes = useMemo(() => {
    return ['All', ...new Set(equipmentList.map(item => item.type))];
  }, [equipmentList]);

  const displayEquipment = useMemo(() => {
    let list = equipmentList;
    
    // 1. Type Filter
    if (filters.type !== 'All') {
      list = list.filter(item => item.type === filters.type);
    }
    
    // 2. Price Filter
    if (filters.maxPrice) {
      list = list.filter(item => item.price <= filters.maxPrice);
    }

    // 3. Sort
    if (filters.sort === 'price_asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (filters.sort === 'price_desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (filters.sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      list = list.filter(item => 
        item.name.toLowerCase().includes(lowerSearch) || 
        item.type.toLowerCase().includes(lowerSearch)
      );
    }
    
    if (!userLocation) return list;
    
    // Distribute vehicles around userLocation (roughly within ~5-10km radius)
    return list.map(item => {
      // Deterministic pseudo-random offset based on item.id
      const latOffset = (Math.sin(item.id * 12.9898) * 0.05);
      const lngOffset = (Math.cos(item.id * 78.233) * 0.05);
      
      return {
        ...item,
        location: [userLocation[0] + latOffset, userLocation[1] + lngOffset]
      };
    });
  }, [equipmentList, userLocation, searchTerm, filters]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold">{t('equipment.available')}</h1>
          <p className="text-slate-600 dark:text-slate-400">{t('equipment.findAndRent')}</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-grow md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder={t('equipment.search')} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-12 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <VoiceSearchButton onResult={(text) => setSearchTerm(text)} />
            </div>
          </div>
          
          <select 
            value={simulatedMonth} 
            onChange={(e) => setSimulatedMonth(parseInt(e.target.value))}
            className="p-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-white dark:bg-slate-800 text-sm font-medium focus:outline-none cursor-pointer hidden md:block text-slate-600 dark:text-slate-300"
            title="Simulate Month for Dynamic Pricing"
          >
            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
              <option key={i} value={i}>{m}</option>
            ))}
          </select>

          <div className="relative">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className={`p-2 border rounded-xl flex items-center justify-center transition-colors ${showFilters ? 'bg-primary-50 border-primary-500 text-primary-600 dark:bg-primary-900/30 dark:border-primary-500' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              <Filter className="h-5 w-5" />
            </button>
            
            {showFilters && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-4 z-50">
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2">Equipment Type</label>
                  <select 
                    value={filters.type}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                    className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none"
                  >
                    {uniqueTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                
                <div className="mb-4">
                  <label className="block text-sm font-bold mb-2">Max Price (₹{filters.maxPrice})</label>
                  <input 
                    type="range" 
                    min="500" max="15000" step="500"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters({...filters, maxPrice: parseInt(e.target.value)})}
                    className="w-full accent-primary-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">Sort By</label>
                  <select 
                    value={filters.sort}
                    onChange={(e) => setFilters({...filters, sort: e.target.value})}
                    className="w-full p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none"
                  >
                    <option value="none">Recommended</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={requestLocation}
            className="p-2 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center text-slate-500 hidden md:flex"
            title="Locate Me"
          >
            <Navigation className="h-5 w-5" />
          </button>
          
          <div className="flex border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden p-1 bg-slate-50 dark:bg-slate-800/50">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg ${viewMode === 'grid' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500'}`}
            >
              <Grid className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setViewMode('map')}
              className={`p-1.5 rounded-lg ${viewMode === 'map' ? 'bg-white dark:bg-slate-700 shadow-sm' : 'text-slate-500'}`}
            >
              <MapIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayEquipment.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden flex flex-col hover:shadow-2xl transition-all"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
                <div className="absolute top-3 right-3 flex gap-2">
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleSavedEquipment(item.id); }}
                    className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-2 rounded-lg text-sm font-bold flex items-center justify-center transition-colors hover:bg-white dark:hover:bg-slate-800"
                  >
                    <Heart className={`h-4 w-4 ${savedEquipments.includes(item.id) ? 'fill-red-500 text-red-500' : 'text-slate-500 dark:text-slate-400'}`} />
                  </button>
                  <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-2 py-1 rounded-lg text-sm font-bold flex items-center gap-1">
                    <Star className="h-4 w-4 text-amber-400 fill-amber-400" /> {item.rating}
                  </div>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-sm font-medium text-primary-600 dark:text-primary-400 mb-1">{item.type}</div>
                <h3 className="text-xl font-bold mb-2 line-clamp-1">{item.name}</h3>
                
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm mb-4">
                  <MapPin className="h-4 w-4" /> {t('equipment.milesAway', { count: item.address })}
                </div>
                
                <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    {item.isSurging ? (
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1 text-xs text-orange-500 font-bold bg-orange-100 dark:bg-orange-900/30 px-2 py-0.5 rounded-full w-fit mb-1">
                          <TrendingUp className="h-3 w-3" /> High Demand (+{item.surgePercentage}%)
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl font-bold text-orange-600 dark:text-orange-400">₹{item.price}</span>
                          <span className="text-sm line-through text-slate-400">₹{item.basePrice}</span>
                          <span className="text-slate-500 text-sm">{t('equipment.day')}</span>
                        </div>
                      </div>
                    ) : (
                      <>
                        <span className="text-2xl font-bold text-slate-900 dark:text-white">₹{item.price}</span>
                        <span className="text-slate-500 text-sm">{t('equipment.day')}</span>
                      </>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <a 
                      href={`tel:+9198765${Math.floor(10000 + Math.random() * 90000)}`} 
                      className="p-2.5 bg-green-100 text-green-600 hover:bg-green-200 dark:bg-green-900/40 dark:text-green-400 dark:hover:bg-green-900/60 rounded-xl transition-colors flex items-center justify-center"
                      title="Call Owner"
                    >
                      <PhoneCall className="h-5 w-5" />
                    </a>
                    <button 
                      onClick={() => handleBookClick(item)}
                      className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-xl font-medium transition-colors"
                    >
                      {t('equipment.bookNow')}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="h-[600px] w-full rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-xl relative z-0"
        >
          <MapContainer center={mapCenter} zoom={13} scrollWheelZoom={false} className="h-full w-full">
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapUpdater center={mapCenter} />
            {userLocation && (
              <Marker position={userLocation} icon={new L.Icon({
                iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
                shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34],
                shadowSize: [41, 41]
              })}>
                <Popup>{t('equipment.myLocation') || 'My Location'}</Popup>
              </Marker>
            )}
            {displayEquipment.map((item) => (
              <Marker key={item.id} position={item.location}>
                <Popup className="custom-popup">
                  <div className="p-1">
                    <img src={item.image} alt={item.name} className="w-full h-24 object-cover rounded-lg mb-2" />
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-sm text-slate-600">₹{item.price}{t('equipment.day')}</p>
                    <div className="flex gap-2 mt-2">
                      <a 
                        href={`tel:+9198765${Math.floor(10000 + Math.random() * 90000)}`}
                        className="flex-1 bg-green-500 text-white py-1.5 rounded-md text-sm text-center flex items-center justify-center gap-1"
                      >
                        <PhoneCall className="h-3 w-3" /> Call
                      </a>
                      <button 
                        onClick={() => handleBookClick(item)}
                        className="flex-1 bg-primary-500 text-white py-1.5 rounded-md text-sm"
                      >
                        {t('equipment.book')}
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </motion.div>
      )}

      <BookingModal 
        isOpen={!!selectedEquipment} 
        onClose={() => setSelectedEquipment(null)} 
        equipment={selectedEquipment} 
      />
    </div>
  );
};

export default EquipmentListings;
