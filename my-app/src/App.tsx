import { useState } from 'react';
import { Home, MessageSquare, Bell, Package, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Dashboard from './components/Dashboard';
import MyListings from './components/MyListings';
import Messaging from './components/Messaging';
import Reviews from './components/Reviews';
import Auth from './components/Auth';
import Notifications from './components/Notifications';

export type Page = 
  | 'home'
  | 'messages'
  | 'notifications'
  | 'listings'
  | 'settings'
  | 'reviews';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('Alex Sanders');
  const [userEmail, setUserEmail] = useState('alex.s@ubc.ca');
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleLogin = (name: string, email: string) => {
    setUserName(name);
    setUserEmail(email);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('home');
  };

  // Show auth page if not authenticated
  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  const navigation = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: 3 },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: 5 },
    { id: 'listings', label: 'My Listings', icon: Package },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'listings':
      return <MyListings onNavigate={setCurrentPage} />;
      case 'messages':
        return <Messaging />;
      case 'notifications':
        return <Notifications />;
      case 'reviews':
        return <Reviews />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-[#002145] tracking-tight">DormDash</h1>
          <p className="text-slate-500 text-sm mt-1">Campus Marketplace</p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id as Page)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#002145] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && !isActive && (
                  <span className="bg-[#0055B7] text-white text-xs px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0055B7] to-[#002145] flex items-center justify-center text-white">
              {userName.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="flex-1">
              <p className="text-slate-900">{userName}</p>
              <p className="text-sm text-slate-500">{userEmail}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full mt-2 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}