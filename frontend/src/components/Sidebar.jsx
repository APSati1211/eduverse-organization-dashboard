import React from 'react';
import { 
  LayoutDashboard, Users, Building2, BookOpen, Briefcase, 
  Trophy, MessageSquare, Bell, ShieldCheck, BarChart3, 
  Settings, UserCircle, LogOut 
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      isActive 
        ? 'bg-slate-800 text-blue-400 border-l-4 border-blue-500' 
        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium text-sm">{label}</span>
  </button>
);

export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { label: 'Dashboard', icon: LayoutDashboard },
    { label: 'User Management', icon: Users },
    { label: 'Dept. Management', icon: Building2 },
    { label: 'Courses', icon: BookOpen },
    { label: 'Placement Cell', icon: Briefcase },
    { label: 'Gamification', icon: Trophy },
    { label: 'Communication', icon: MessageSquare },
    { label: 'AI Alerts', icon: Bell },
    { label: 'Trust Center', icon: ShieldCheck },
    { label: 'Analytics', icon: BarChart3 },
  ];

  const bottomNavItems = [
    { label: 'Settings', icon: Settings },
    { label: 'Profile', icon: UserCircle },
    { label: 'Logout', icon: LogOut },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">
          E
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          EduVerse
        </span>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1 scrollbar-hide">
        {navItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            isActive={activeTab === item.label}
            onClick={() => setActiveTab(item.label)}
          />
        ))}
      </div>

      {/* Bottom Action Navigation */}
      <div className="p-3 border-t border-slate-800 space-y-1">
        {bottomNavItems.map((item) => (
          <SidebarItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            isActive={activeTab === item.label}
            onClick={() => setActiveTab(item.label)}
          />
        ))}
      </div>
    </aside>
  );
}