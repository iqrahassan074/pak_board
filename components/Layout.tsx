import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, LogOut, LayoutDashboard, BookOpen, GraduationCap, UserCircle, HelpCircle } from 'lucide-react';
import Chatbot from './Chatbot';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Dark Mode Logic
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && systemTheme)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Boards', path: '/boards', icon: BookOpen },
    { label: 'How to Use', path: '/guide', icon: HelpCircle },
    { label: 'Profile', path: '/profile', icon: UserCircle },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Navbar - Fixed at the top */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden focus:outline-none focus:ring-2 focus:ring-pak-500"
              >
                {isSidebarOpen ? <X /> : <Menu />}
              </button>
              <Link to="/" className="flex items-center gap-2 group">
                <div className="bg-pak-600 text-white p-2 rounded-lg group-hover:rotate-12 transition-transform shadow-lg shadow-pak-500/20">
                   <GraduationCap size={24} />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pak-700 to-pak-500 dark:from-pak-400 dark:to-pak-200 hidden sm:block">
                  PakStudy
                </span>
              </Link>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-full border border-gray-200 dark:border-gray-700">
                 <button
                   onClick={() => !isDarkMode && toggleTheme()}
                   className={`p-1.5 rounded-full transition-all ${isDarkMode ? 'text-gray-400 hover:text-gray-600' : 'bg-white shadow-sm text-yellow-500'}`}
                 >
                   <Sun size={18} />
                 </button>
                 <button
                   onClick={() => isDarkMode && toggleTheme()}
                   className={`p-1.5 rounded-full transition-all ${!isDarkMode ? 'text-gray-400 hover:text-gray-600' : 'bg-gray-700 shadow-sm text-pak-300'}`}
                 >
                   <Moon size={18} />
                 </button>
              </div>

              {user ? (
                 <div className="flex items-center gap-4">
                   <span className="hidden md:block text-sm font-medium text-gray-700 dark:text-gray-300">
                     {user.name}
                   </span>
                   <button
                     onClick={onLogout}
                     className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition"
                     title="Logout"
                   >
                     <LogOut size={20} />
                   </button>
                 </div>
              ) : (
                <div className="flex gap-2">
                   <Link to="/login" className="text-sm font-medium px-4 py-2 text-gray-700 dark:text-gray-200 hover:text-pak-600">Login</Link>
                   <Link to="/register" className="text-sm font-medium px-4 py-2 bg-pak-600 text-white rounded-lg hover:bg-pak-700 transition shadow-lg shadow-pak-500/30">Get Started</Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar - Fixed on Desktop */}
      <aside className="fixed top-16 bottom-0 left-0 z-40 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 hidden lg:flex flex-col transition-colors duration-300 overflow-y-auto">
        <div className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                location.pathname === item.path
                  ? 'bg-pak-50 dark:bg-pak-900/20 text-pak-700 dark:text-pak-300 font-medium shadow-sm border border-pak-100 dark:border-pak-800'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-pak-600 dark:hover:text-pak-400'
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          ))}
        </div>
        
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <div className="bg-gradient-to-br from-pak-600 to-pak-800 rounded-xl p-4 text-white text-center">
            <p className="text-sm font-medium mb-2">Need Help?</p>
            <p className="text-xs text-pak-100 mb-3">Ask our AI Tutor for instant support.</p>
            <div className="text-xs bg-white/20 rounded-lg py-1 px-2 inline-block">24/7 Active</div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={() => setIsSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-2xl p-4 flex flex-col transition-transform duration-300">
            <div className="flex justify-between items-center mb-8 mt-2">
               <div className="flex items-center gap-2">
                  <div className="bg-pak-600 text-white p-1.5 rounded-lg">
                     <GraduationCap size={20} />
                  </div>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">PakStudy</span>
               </div>
               <button onClick={() => setIsSidebarOpen(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full text-gray-500">
                 <X size={20} />
               </button>
            </div>
            <div className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    location.pathname === item.path
                      ? 'bg-pak-50 dark:bg-pak-900/20 text-pak-700 dark:text-pak-300 font-medium'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                  }`}
                >
                  <item.icon size={20} />
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-800">
               <button
                  onClick={toggleTheme}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800"
               >
                 {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                 {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
               </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area - Pushed right on desktop */}
      <main className="lg:ml-64 pt-16 min-h-screen transition-all duration-300">
        <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
           {children}
        </div>
      </main>

      <Chatbot />
    </div>
  );
};

export default Layout;