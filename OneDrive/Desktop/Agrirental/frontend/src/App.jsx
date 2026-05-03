import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import EquipmentListings from './pages/EquipmentListings';
import AddEquipment from './pages/AddEquipment';
import Notification from './components/Notification';
import FloatingMenu from './components/FloatingMenu';
import { useStore } from './store/useStore';
import { useEffect } from 'react';

function App() {
  const { isDarkMode } = useStore();

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans transition-colors duration-300 relative">
        <Notification />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/equipment" element={<EquipmentListings />} />
            <Route path="/add-equipment" element={<AddEquipment />} />
          </Routes>
        </main>
        <Footer />
        <FloatingMenu />
      </div>
    </Router>
  );
}

export default App;
