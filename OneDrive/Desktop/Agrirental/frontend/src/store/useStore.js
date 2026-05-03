import { create } from 'zustand';
import { calculateDynamicPricing } from '../utils/pricingAI';

const initialRawEquipment = [
  { id: 1, name: 'John Deere 5000 Series', type: 'Tractor', basePrice: 4000, rating: 4.8, location: [51.505, -0.09], address: 2, image: '/images/tractor_john_deere.png' },
  { id: 2, name: 'Case IH Axial-Flow', type: 'Harvester', basePrice: 9500, rating: 4.9, location: [51.51, -0.1], address: 5, image: '/images/harvester_case_ih.png' },
  { id: 3, name: 'Kuhn VB 3160', type: 'Baler', basePrice: 2800, rating: 4.5, location: [51.49, -0.08], address: 1, image: '/images/kuhn_baler.png' },
  { id: 4, name: 'Mahindra Novo 605', type: 'Tractor', basePrice: 3500, rating: 4.7, location: [51.52, -0.12], address: 4, image: '/images/tractor_mahindra.png' },
  { id: 5, name: 'Lemken Opal 090', type: 'Plough', basePrice: 800, rating: 4.6, location: [51.48, -0.11], address: 3, image: '/images/plough_equipment.png' },
  { id: 6, name: 'Swaraj 744 FE', type: 'Tractor', basePrice: 3200, rating: 4.8, location: [51.495, -0.07], address: 1, image: '/images/tractor_swaraj.png' },
  { id: 7, name: 'Massey Ferguson 241 DI', type: 'Tractor', basePrice: 3000, rating: 4.6, location: [51.53, -0.06], address: 3, image: '/images/tractor_mahindra.png' },
  { id: 8, name: 'New Holland 3630', type: 'Tractor', basePrice: 3800, rating: 4.8, location: [51.47, -0.13], address: 6, image: '/images/tractor_john_deere.png' },
  { id: 9, name: 'Sonalika DI 745', type: 'Tractor', basePrice: 3100, rating: 4.5, location: [51.54, -0.08], address: 4, image: '/images/tractor_swaraj.png' },
  { id: 10, name: 'Kubota MU4501', type: 'Tractor', basePrice: 4200, rating: 4.9, location: [51.46, -0.09], address: 2, image: '/images/tractor_mahindra.png' },
  { id: 11, name: 'Escorts Powertrac', type: 'Tractor', basePrice: 2900, rating: 4.4, location: [51.515, -0.14], address: 7, image: '/images/tractor_john_deere.png' },
  { id: 12, name: 'Claas Dominator 40', type: 'Harvester', basePrice: 8500, rating: 4.7, location: [51.55, -0.11], address: 8, image: '/images/harvester_case_ih.png' },
  { id: 13, name: 'Preet 987', type: 'Harvester', basePrice: 9000, rating: 4.6, location: [51.45, -0.06], address: 5, image: '/images/harvester_case_ih.png' },
  { id: 14, name: 'Kartar 4000', type: 'Harvester', basePrice: 8800, rating: 4.5, location: [51.49, -0.15], address: 9, image: '/images/harvester_case_ih.png' },
  { id: 15, name: 'Shaktiman Rotavator', type: 'Rotavator', basePrice: 1200, rating: 4.8, location: [51.52, -0.05], address: 2, image: '/images/plough_equipment.png' },
  { id: 16, name: 'Fieldking Disc Harrow', type: 'Plough', basePrice: 900, rating: 4.6, location: [51.50, -0.12], address: 4, image: '/images/plough_equipment.png' },
  { id: 17, name: 'Landforce Cultivator', type: 'Cultivator', basePrice: 700, rating: 4.5, location: [51.48, -0.09], address: 3, image: '/images/plough_equipment.png' },
  { id: 18, name: 'Gedore Seed Drill', type: 'Seeder', basePrice: 1500, rating: 4.7, location: [51.54, -0.13], address: 6, image: '/images/plough_equipment.png' },
  { id: 19, name: 'Garuda Weeder', type: 'Weeder', basePrice: 500, rating: 4.3, location: [51.47, -0.07], address: 2, image: '/images/tool_chainsaw.png' },
  { id: 20, name: 'ASPEE Knapsack Sprayer', type: 'Sprayer', basePrice: 300, rating: 4.6, location: [51.51, -0.05], address: 1, image: '/images/tool_sprayer.png' },
  { id: 21, name: 'Honda Water Pump', type: 'Pump', basePrice: 600, rating: 4.8, location: [51.53, -0.15], address: 7, image: '/images/tool_pump.png' },
  { id: 22, name: 'STIHL Chainsaw', type: 'Tool', basePrice: 800, rating: 4.9, location: [51.46, -0.11], address: 4, image: '/images/tool_chainsaw.png' },
  { id: 23, name: 'Mahindra Earthmaster', type: 'Backhoe', basePrice: 7000, rating: 4.8, location: [51.56, -0.09], address: 10, image: '/images/tool_backhoe.png' },
  { id: 24, name: 'Vicon Fertilizer Spreader', type: 'Spreader', basePrice: 1100, rating: 4.5, location: [51.44, -0.10], address: 8, image: '/images/tool_sprayer.png' },
  { id: 25, name: 'Kverneland Mower', type: 'Mower', basePrice: 2000, rating: 4.7, location: [51.505, -0.16], address: 9, image: '/images/kuhn_baler.png' },
  { id: 26, name: 'Eicher 380', type: 'Tractor', basePrice: 3300, rating: 4.6, location: [51.49, -0.05], address: 2, image: '/images/tractor_john_deere.png' },
];

const processEquipmentList = (list, month) => {
  return list.map(item => ({
    ...item,
    ...calculateDynamicPricing(item.basePrice || item.price, item.type, month)
  }));
};

export const useStore = create((set, get) => ({
  isDarkMode: false,
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  
  simulatedMonth: new Date().getMonth(),
  setSimulatedMonth: (month) => set((state) => ({ 
    simulatedMonth: month,
    equipmentList: processEquipmentList(state._rawEquipmentList, month)
  })),

  user: null, // { id, name, role: 'farmer' | 'owner' }
  setUser: (user) => set({ user }),
  logout: () => set({ user: null }),
  bookings: [],
  addBooking: (booking) => set((state) => ({ bookings: [...state.bookings, booking] })),
  
  savedEquipments: [],
  toggleSavedEquipment: (id) => set((state) => ({
    savedEquipments: state.savedEquipments.includes(id) 
      ? state.savedEquipments.filter(eId => eId !== id)
      : [...state.savedEquipments, id]
  })),
  
  notification: null,
  showNotification: (message, type = 'success') => {
    set({ notification: { message, type } });
    setTimeout(() => {
      set({ notification: null });
    }, 3000);
  },
  
  _rawEquipmentList: initialRawEquipment,
  equipmentList: processEquipmentList(initialRawEquipment, new Date().getMonth()),
  
  addEquipment: (equipment) => set((state) => {
    const newRawList = [...state._rawEquipmentList, { ...equipment, basePrice: equipment.price }];
    return { 
      _rawEquipmentList: newRawList,
      equipmentList: processEquipmentList(newRawList, state.simulatedMonth) 
    };
  }),
}));
