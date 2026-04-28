import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import GlobalNav from './components/GlobalNav';
import Login from './pages/Login';
import DashboardHome from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import DepartmentManagement from './pages/DepartmentManagement';
import Courses from './pages/Courses';
import PlacementCell from './pages/PlacementCell';
import Gamification from './pages/Gamification';
import Communication from './pages/Communication';
import AIAlerts from './pages/AIAlerts';
import TrustCenter from './pages/TrustCenter';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import Profile from './pages/Profile';
import Logout from './pages/Logout';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [user, setUser] = useState(null);
  const [isInitializing, setIsCheckingAuth] = useState(true);

  // --- Check for existing session on page refresh ---
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    const savedUser = localStorage.getItem('user');

    if (token && savedUser) {
      try {
        setUser(JSON.parse(savedUser));
        setIsAuthenticated(true);
      } catch (error) {
        console.error("Failed to parse user data", error);
        handleLogout();
      }
    }
    // Stop the loading spinner once we've checked
    setIsCheckingAuth(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    // Clear all storage on logout
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
    setActiveTab('Dashboard');
  };

  // Show a blank/loading screen while checking auth to prevent flashing the login page
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 size={48} className="text-blue-500 animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard': return <DashboardHome user={user} />;
      case 'User Management': return <UserManagement user={user} />;
      case 'Dept. Management': return <DepartmentManagement user={user} />;
      case 'Courses': return <Courses user={user} />;
      case 'Placement Cell': return <PlacementCell user={user} />;
      case 'Gamification': return <Gamification user={user} />;
      case 'Communication': return <Communication user={user} />;
      case 'AI Alerts': return <AIAlerts user={user} />;
      case 'Trust Center': return <TrustCenter user={user} />;
      case 'Analytics': return <Analytics user={user} />;
      case 'Settings': return <Settings user={user} />;
      case 'Profile': return <Profile user={user} />;
      case 'Logout': return <Logout onLogoutConfirm={handleLogout} />;
      default:
        return (
          <div className="p-8 flex items-center justify-center h-full text-slate-500">
            {activeTab} Module Construction Pending...
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">
      <GlobalNav />
      <div className="flex w-full" style={{ paddingTop: '60px' }}>
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-y-auto bg-[#0A0F1C] scrollbar-hide">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
