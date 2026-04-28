import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer, 
  AreaChart, Area, LineChart, Line, CartesianGrid, Legend, ComposedChart, 
  PieChart, Pie, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { 
  Plus, X, CheckCircle2, AlertTriangle, TrendingUp, Users, BookOpen, 
  Briefcase, Download, Calendar, Activity, Server, Database, Search, 
  ChevronLeft, ChevronRight, MoreVertical, Edit, Trash2, Mail, Bell, 
  Clock, Shield, Settings, FileText, FileSpreadsheet, CheckSquare, 
  Circle, AlertCircle, RefreshCw, Zap
} from 'lucide-react';

// ============================================================================
// 1. EXTENSIVE MOCK DATA GENERATION
// ============================================================================

// --- Chart Data ---
const leaderboardData = [
  { name: 'Computer Science', score: 250, target: 200, efficiency: 95 },
  { name: 'Business Admin', score: 180, target: 150, efficiency: 88 },
  { name: 'Engineering', score: 160, target: 170, efficiency: 76 },
  { name: 'Arts & Design', score: 140, target: 120, efficiency: 92 },
  { name: 'Physics', score: 90, target: 100, efficiency: 85 },
  { name: 'Mathematics', score: 85, target: 90, efficiency: 81 },
  { name: 'Literature', score: 70, target: 60, efficiency: 94 },
];

const funnelData = [
  { stage: 'Site Visitors', count: 15000 },
  { stage: 'Sign Ups', count: 8500 },
  { stage: 'Enrolled', count: 4200 },
  { stage: 'Completed Course', count: 1800 },
  { stage: 'Verified Skill', count: 1200 },
  { stage: 'Hired/Placed', count: 450 },
];

const enrollmentTrends = [
  { date: 'Jan', undergrad: 4000, postgrad: 2400, online: 2400 },
  { date: 'Feb', undergrad: 3000, postgrad: 1398, online: 2210 },
  { date: 'Mar', undergrad: 2000, postgrad: 9800, online: 2290 },
  { date: 'Apr', undergrad: 2780, postgrad: 3908, online: 2000 },
  { date: 'May', undergrad: 1890, postgrad: 4800, online: 2181 },
  { date: 'Jun', undergrad: 2390, postgrad: 3800, online: 2500 },
  { date: 'Jul', undergrad: 3490, postgrad: 4300, online: 2100 },
  { date: 'Aug', undergrad: 4000, postgrad: 2400, online: 2400 },
  { date: 'Sep', undergrad: 3000, postgrad: 1398, online: 2210 },
  { date: 'Oct', undergrad: 2000, postgrad: 9800, online: 2290 },
  { date: 'Nov', undergrad: 2780, postgrad: 3908, online: 2000 },
  { date: 'Dec', undergrad: 1890, postgrad: 4800, online: 2181 },
];

const revenueData = [
  { month: 'Jan', tuition: 40000, grants: 24000, expenses: 38000, net: 26000 },
  { month: 'Feb', tuition: 45000, grants: 20000, expenses: 42000, net: 23000 },
  { month: 'Mar', tuition: 50000, grants: 30000, expenses: 45000, net: 35000 },
  { month: 'Apr', tuition: 48000, grants: 25000, expenses: 43000, net: 30000 },
  { month: 'May', tuition: 52000, grants: 22000, expenses: 46000, net: 28000 },
  { month: 'Jun', tuition: 55000, grants: 28000, expenses: 48000, net: 35000 },
];

const deviceDemographics = [
  { name: 'Desktop (Win/Mac)', value: 4500, color: '#3b82f6' },
  { name: 'Mobile (iOS)', value: 3200, color: '#8b5cf6' },
  { name: 'Mobile (Android)', value: 2800, color: '#10b981' },
  { name: 'Tablet / iPad', value: 1500, color: '#f59e0b' },
];

const radarData = [
  { subject: 'Code/Tech', A: 120, B: 110, fullMark: 150 },
  { subject: 'Business', A: 98, B: 130, fullMark: 150 },
  { subject: 'Design', A: 86, B: 130, fullMark: 150 },
  { subject: 'Science', A: 99, B: 100, fullMark: 150 },
  { subject: 'Math', A: 85, B: 90, fullMark: 150 },
  { subject: 'Arts', A: 65, B: 85, fullMark: 150 },
];

// --- Activity Feed ---
const activityFeed = [
  { id: 1, type: 'success', title: 'System Backup Completed', time: '10 mins ago', user: 'System', desc: 'Automated DB snapshot uploaded to S3.' },
  { id: 2, type: 'info', title: 'New Course Published', time: '45 mins ago', user: 'Sarah Jenkins', desc: 'CS-404 Advanced Algorithms is now live.' },
  { id: 3, type: 'warning', title: 'High Server Load', time: '2 hours ago', user: 'AI Monitor', desc: 'Video streaming cluster reached 88% capacity.' },
  { id: 4, type: 'success', title: 'Placement Goal Reached', time: '3 hours ago', user: 'Career Cell', desc: '100th student hired by TechCorp Global.' },
  { id: 5, type: 'info', title: 'Department Head Added', time: '5 hours ago', user: 'Admin', desc: 'Alice Smith assigned to Business Dept.' },
  { id: 6, type: 'error', title: 'Failed Login Attempts', time: '1 day ago', user: 'Security', desc: 'Multiple failed WebAuthn attempts for ID #492.' },
  { id: 7, type: 'success', title: 'Payment Gateway Synced', time: '1 day ago', user: 'Finance', desc: 'Stripe webhook successfully reconciled 450 invoices.' },
  { id: 8, type: 'info', title: 'Bulk Import Success', time: '2 days ago', user: 'Admin', desc: 'Imported 1,200 new student records via CSV.' },
];

// --- Generating Large Table Data (50 entries for pagination) ---
const generateDeptHeads = () => {
  const depts = ['Computer Science', 'Business', 'Engineering', 'Arts & Design', 'Physics', 'Mathematics', 'Medicine', 'Law'];
  const colors = ['text-blue-400 bg-blue-400/10', 'text-purple-400 bg-purple-400/10', 'text-emerald-400 bg-emerald-400/10', 'text-orange-400 bg-orange-400/10', 'text-pink-400 bg-pink-400/10'];
  const status = ['Online', 'Offline', 'Away', 'In Meeting'];
  
  return Array.from({ length: 50 }).map((_, i) => ({
    id: `DH-${1000 + i}`,
    name: `Professor ${String.fromCharCode(65 + (i % 26))} ${i + 1}`,
    email: `prof${i+1}@eduverse.edu`,
    dept: depts[Math.floor(Math.random() * depts.length)],
    faculty: Math.floor(Math.random() * 40) + 5,
    students: Math.floor(Math.random() * 2000) + 100,
    color: colors[Math.floor(Math.random() * colors.length)],
    status: status[Math.floor(Math.random() * status.length)],
    joinDate: `202${Math.floor(Math.random() * 5)}-0${Math.floor(Math.random() * 9) + 1}-1${Math.floor(Math.random() * 9)}`
  }));
};

const initialDeptHeads = generateDeptHeads();

// ============================================================================
// 2. HELPER COMPONENTS
// ============================================================================

// KPI Card Component
const KpiCard = ({ title, value, icon, trend, trendUp, isAlert, bgClass = 'bg-slate-900' }) => (
  <div className={`p-6 rounded-xl border ${isAlert ? 'bg-red-950/20 border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.1)]' : `${bgClass} border-slate-800`} transition-all hover:shadow-lg hover:-translate-y-1`}>
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="text-sm font-medium text-slate-400">{title}</h3>
        <p className={`text-3xl font-bold mt-1 ${isAlert ? 'text-red-400' : 'text-slate-100'}`}>{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${isAlert ? 'bg-red-500/10 text-red-400' : 'bg-blue-500/10 text-blue-400'}`}>
        {icon}
      </div>
    </div>
    {trend && (
      <div className="flex items-center text-xs mt-4">
        <span className={`flex items-center font-medium ${trendUp ? 'text-emerald-400' : 'text-red-400'}`}>
          {trendUp ? <TrendingUp size={14} className="mr-1" /> : <TrendingUp size={14} className="mr-1 transform rotate-180" />}
          {trend}
        </span>
        <span className="text-slate-500 ml-2">vs last period</span>
      </div>
    )}
  </div>
);

// Custom Recharts Tooltip
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 border border-slate-700 p-4 rounded-xl shadow-2xl backdrop-blur-md z-50">
        <p className="text-slate-200 font-bold mb-3 pb-2 border-b border-slate-800">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex justify-between items-center space-x-6 mb-1.5">
            <span className="text-sm flex items-center" style={{ color: entry.color }}>
              <span className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }}></span>
              {entry.name}
            </span>
            <span className="font-bold text-slate-100">{entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// ============================================================================
// 3. MAIN DASHBOARD COMPONENT
// ============================================================================

export default function Dashboard() {
  // --- 3.1 State Management ---
  
  // Global States
  const [globalDateRange, setGlobalDateRange] = useState('Last 30 Days');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showNotifMenu, setShowNotifMenu] = useState(false);
  
  // Toasts
  const [toasts, setToasts] = useState([]);

  // Data States
  const [deptHeads, setDeptHeads] = useState(initialDeptHeads);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review Budget Proposal for Q3', completed: false, priority: 'High' },
    { id: 2, text: 'Approve new CS Curriculum', completed: true, priority: 'Medium' },
    { id: 3, text: 'Schedule meeting with TechCorp Partners', completed: false, priority: 'Low' },
    { id: 4, text: 'Server Maintenance Window', completed: false, priority: 'High' },
  ]);

  // Modal States
  const [showAddHeadModal, setShowAddHeadModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  
  // Form States
  const [newHead, setNewHead] = useState({ name: '', dept: '', email: '' });
  const [newTask, setNewTask] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  
  // Export Wizard State
  const [exportConfig, setExportConfig] = useState({
    format: 'pdf', sections: { kpi: true, charts: true, tables: true, logs: false },
    watermark: true, scheduleEmail: false, emailAddress: ''
  });

  // Table Pagination & Search
  const [tableSearch, setTableSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'students', direction: 'desc' });
  const itemsPerPage = 8;

  // System Health Simulation (Auto-updating)
  const [systemHealth, setSystemHealth] = useState({ cpu: 42, ram: 68, db: 145, latency: 24 });

  // --- 3.2 Effects & Lifecycles ---

  // Simulate dynamic system health updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemHealth(prev => ({
        cpu: Math.max(10, Math.min(100, prev.cpu + (Math.random() * 10 - 5))),
        ram: Math.max(20, Math.min(100, prev.ram + (Math.random() * 4 - 2))),
        db: Math.max(50, Math.min(500, prev.db + (Math.random() * 20 - 10))),
        latency: Math.max(5, Math.min(150, prev.latency + (Math.random() * 10 - 5)))
      }));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // --- 3.3 Handlers ---

  const triggerToast = (msg, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const handleGlobalRefresh = () => {
    setIsRefreshing(true);
    // Simulate API fetch delay
    setTimeout(() => {
      setIsRefreshing(false);
      triggerToast(`Data synchronized for ${globalDateRange}`);
    }, 1500);
  };

  const handleAddDeptHead = (e) => {
    e.preventDefault();
    if (!newHead.name || !newHead.dept) return;

    const colors = ['text-emerald-400 bg-emerald-400/10', 'text-pink-400 bg-pink-400/10', 'text-indigo-400 bg-indigo-400/10', 'text-cyan-400 bg-cyan-400/10'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    const newEntry = { 
      id: `DH-${1000 + deptHeads.length + 1}`,
      name: newHead.name, 
      email: newHead.email || `${newHead.name.replace(/\s+/g, '').toLowerCase()}@eduverse.edu`,
      dept: newHead.dept, 
      faculty: 0, 
      students: 0,
      color: randomColor,
      status: 'Online',
      joinDate: new Date().toISOString().split('T')[0]
    };

    setDeptHeads([newEntry, ...deptHeads]);
    setShowAddHeadModal(false);
    setNewHead({ name: '', dept: '', email: '' });
    triggerToast('Department Head officially provisioned.');
  };

  const handleExportSubmit = (e) => {
    e.preventDefault();
    triggerToast(`Initiating ${exportConfig.format.toUpperCase()} export... Please wait.`, 'info');
    setShowExportModal(false);
    setTimeout(() => {
      triggerToast('Export completed and downloaded to your device.');
    }, 2500);
  };

  const handleAddTask = (e) => {
    if (e.key === 'Enter' && newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, priority: taskPriority }]);
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const openProfile = (head) => {
    setSelectedProfile(head);
    setShowProfileModal(true);
  };

  // --- 3.4 Data Processing ---

  const sortedAndFilteredHeads = useMemo(() => {
    let result = [...deptHeads];
    
    if (tableSearch) {
      result = result.filter(item => 
        item.name.toLowerCase().includes(tableSearch.toLowerCase()) ||
        item.dept.toLowerCase().includes(tableSearch.toLowerCase()) ||
        item.id.toLowerCase().includes(tableSearch.toLowerCase())
      );
    }

    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [deptHeads, tableSearch, sortConfig]);

  const totalPages = Math.ceil(sortedAndFilteredHeads.length / itemsPerPage);
  const currentTableData = sortedAndFilteredHeads.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // ============================================================================
  // 4. RENDER UI
  // ============================================================================

  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-200 font-sans relative pb-20">
      
      {/* --- Toasts Container --- */}
      <div className="fixed top-8 right-8 z-[100] flex flex-col space-y-3 pointer-events-none">
        {toasts.map(toast => (
          <div key={toast.id} className={`px-5 py-4 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in pointer-events-auto border ${
            toast.type === 'error' ? 'bg-red-950/90 border-red-500/50 text-red-200' : 
            toast.type === 'info' ? 'bg-blue-950/90 border-blue-500/50 text-blue-200' : 
            'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
          } backdrop-blur-md`}>
            {toast.type === 'error' ? <AlertTriangle size={20} /> : toast.type === 'info' ? <Activity size={20} /> : <CheckCircle2 size={20} />}
            <span className="font-medium text-sm">{toast.msg}</span>
          </div>
        ))}
      </div>

      {/* --- Top Navigation Bar --- */}
      <nav className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-blue-500/20">E</div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 hidden md:block">Control Plane</h1>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input type="text" placeholder="Global search (Ctrl+K)" className="w-64 bg-slate-950 border border-slate-700 rounded-full pl-10 pr-4 py-2 text-sm outline-none focus:border-blue-500 transition-colors" />
          </div>
          
          <div className="relative">
            <button onClick={() => setShowNotifMenu(!showNotifMenu)} className="p-2 relative text-slate-400 hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-900 animate-pulse"></span>
            </button>
            {showNotifMenu && (
              <div className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50 animate-fade-in">
                <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-800/50">
                  <h3 className="font-bold text-slate-100">Notifications</h3>
                  <span className="text-xs text-blue-400 cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {activityFeed.slice(0, 5).map(feed => (
                    <div key={feed.id} className="p-4 border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors cursor-pointer">
                      <div className="flex items-start space-x-3">
                        <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${feed.type==='error'?'bg-red-500':feed.type==='warning'?'bg-yellow-500':feed.type==='info'?'bg-blue-500':'bg-emerald-500'}`}></div>
                        <div>
                          <p className="text-sm font-medium text-slate-200">{feed.title}</p>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-1">{feed.desc}</p>
                          <p className="text-[10px] text-slate-500 mt-2">{feed.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 text-center border-t border-slate-800 bg-slate-950 hover:bg-slate-900 cursor-pointer transition-colors text-sm text-blue-400">View All Notifications</div>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-3 border-l border-slate-700 pl-6 cursor-pointer">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-200">Super Admin</p>
              <p className="text-xs text-emerald-400 flex items-center justify-end"><div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5 animate-pulse"></div> Online</p>
            </div>
            <img src="https://ui-avatars.com/api/?name=Super+Admin&background=0D8ABC&color=fff" alt="Avatar" className="w-10 h-10 rounded-full border-2 border-slate-700 hover:border-blue-500 transition-colors" />
          </div>
        </div>
      </nav>

      <div className="p-8 max-w-[1600px] mx-auto space-y-8">
        
        {/* --- Header & Global Controls --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-xl">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-100 tracking-tight">Organization Overview</h2>
            <p className="text-slate-400 text-sm mt-1">Holistic view of EdTech platform performance, system health, and academic hierarchy.</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-slate-950 border border-slate-700 rounded-lg p-1">
              {['Today', '7 Days', '30 Days', 'YTD'].map(range => (
                <button 
                  key={range}
                  onClick={() => { setGlobalDateRange(range); handleGlobalRefresh(); }}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${globalDateRange === range ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
                >
                  {range}
                </button>
              ))}
            </div>
            <button 
              onClick={handleGlobalRefresh}
              className={`p-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg transition-all ${isRefreshing ? 'animate-spin text-blue-400' : ''}`}
              title="Force Sync Data"
            >
              <RefreshCw size={18} />
            </button>
            <button 
              onClick={() => setShowExportModal(true)}
              className="px-5 py-2.5 bg-slate-100 hover:bg-white text-slate-900 rounded-lg font-bold flex items-center space-x-2 transition-colors shadow-lg shadow-white/10"
            >
              <Download size={18} /> <span>Generate Report</span>
            </button>
          </div>
        </div>

        {/* --- ROW 1: KPI Cards --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <KpiCard title="Total Enrolled Students" value="124,450" icon={<Users size={24} />} trend="12.5%" trendUp={true} bgClass="bg-gradient-to-br from-slate-900 to-slate-800" />
          <KpiCard title="Active Faculty Members" value="1,120" icon={<Briefcase size={24} />} trend="3.2%" trendUp={true} />
          <KpiCard title="Avg. Course Mastery" value="84.2%" icon={<BookOpen size={24} />} trend="1.1%" trendUp={false} />
          <KpiCard title="At-Risk Profiles" value="452" icon={<AlertTriangle size={24} />} trend="15%" trendUp={false} isAlert={true} />
        </div>

        {/* --- ROW 2: Complex Charts --- */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-[450px]">
          {/* Enrollment Trend */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 xl:col-span-2 flex flex-col shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-200 flex items-center"><TrendingUp className="mr-2 text-emerald-400" size={20} /> Multi-Tier Enrollment Trends</h3>
              <button className="text-xs text-slate-400 hover:text-white flex items-center"><Settings size={14} className="mr-1" /> Options</button>
            </div>
            <div className="flex-1 min-h-0 w-full">
              <ResponsiveContainer>
                <AreaChart data={enrollmentTrends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorUg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPg" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="date" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(value) => `${value/1000}k`} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend verticalAlign="top" height={36} iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }} />
                  <Area type="monotone" dataKey="undergrad" name="Undergraduate" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorUg)" />
                  <Area type="monotone" dataKey="postgrad" name="Postgraduate" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorPg)" />
                  <Area type="monotone" dataKey="online" name="Online Certs" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" fillOpacity={0} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Device Demographics */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 xl:col-span-1 flex flex-col shadow-xl">
            <h3 className="text-lg font-bold text-slate-200 mb-2">Platform Access Devices</h3>
            <p className="text-xs text-slate-500 mb-6">Real-time user-agent parsing.</p>
            <div className="flex-1 min-h-0 w-full relative">
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={deviceDemographics} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={5} dataKey="value" stroke="none">
                    {deviceDemographics.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-white">12k</span>
                <span className="text-xs text-slate-400">Total Users</span>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              {deviceDemographics.map((item, i) => (
                <div key={i} className="flex justify-between items-center text-sm border-b border-slate-800/50 pb-2 last:border-0 last:pb-0">
                  <span className="flex items-center text-slate-300">
                    <div className="w-3 h-3 rounded-full mr-3 shadow-inner" style={{ backgroundColor: item.color }}></div>
                    {item.name}
                  </span>
                  <span className="text-slate-100 font-bold">{(item.value / 120).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* --- ROW 3: Finance, Radar, System Health --- */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 h-auto xl:h-[400px]">
          
          {/* Revenue & Budget */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col shadow-xl">
            <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center"><Activity className="mr-2 text-yellow-400" size={20} /> Financial Utilization</h3>
            <div className="flex-1 min-h-[250px] w-full">
              <ResponsiveContainer>
                <ComposedChart data={revenueData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="month" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} tickFormatter={(v)=>`$${v/1000}k`} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '11px', color: '#cbd5e1' }} />
                  <Bar dataKey="tuition" name="Tuition Rev" stackId="a" fill="#3b82f6" radius={[0,0,4,4]} barSize={30} />
                  <Bar dataKey="grants" name="Grants" stackId="a" fill="#8b5cf6" radius={[4,4,0,0]} />
                  <Line type="monotone" dataKey="expenses" name="OpEx" stroke="#ef4444" strokeWidth={3} dot={{r:4, fill:'#ef4444', stroke:'#0f172a', strokeWidth:2}} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department Radar */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col shadow-xl">
            <h3 className="text-lg font-bold text-slate-200 mb-2">Subject Performance Matrix</h3>
            <p className="text-xs text-slate-500 mb-2">Cohort A vs Cohort B skill mapping.</p>
            <div className="flex-1 min-h-[250px] w-full">
              <ResponsiveContainer>
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{fill: '#94a3b8', fontSize: 11}} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                  <Radar name="Cohort 2025" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.4} />
                  <Radar name="Cohort 2026" dataKey="B" stroke="#10b981" fill="#10b981" fillOpacity={0.4} />
                  <RechartsTooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '11px' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* System Health Monitor */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-200 flex items-center"><Server className="mr-2 text-cyan-400" size={20} /> System Diagnostics</h3>
              <span className="flex items-center text-xs text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20"><div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5 animate-ping"></div> All Systems Operational</span>
            </div>
            
            <div className="space-y-6 flex-1 overflow-y-auto pr-2">
              {/* CPU Widget */}
              <div>
                <div className="flex justify-between text-sm mb-2"><span className="text-slate-300 font-medium">Compute Cluster (CPU)</span><span className={`font-mono font-bold ${systemHealth.cpu > 80 ? 'text-red-400' : 'text-blue-400'}`}>{systemHealth.cpu.toFixed(1)}%</span></div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 shadow-inner overflow-hidden border border-slate-800">
                  <div className={`h-full rounded-full transition-all duration-1000 ease-out ${systemHealth.cpu > 80 ? 'bg-red-500' : 'bg-blue-500'}`} style={{ width: `${systemHealth.cpu}%` }}></div>
                </div>
              </div>
              {/* RAM Widget */}
              <div>
                <div className="flex justify-between text-sm mb-2"><span className="text-slate-300 font-medium">Memory Utilization</span><span className="font-mono font-bold text-purple-400">{systemHealth.ram.toFixed(1)}%</span></div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 shadow-inner overflow-hidden border border-slate-800">
                  <div className="h-full rounded-full transition-all duration-1000 ease-out bg-purple-500" style={{ width: `${systemHealth.ram}%` }}></div>
                </div>
              </div>
              {/* Database Status */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800/50">
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col items-center justify-center">
                  <Database size={20} className="text-orange-400 mb-2" />
                  <span className="text-2xl font-black text-white">{Math.floor(systemHealth.db)}</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">DB Connections</span>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col items-center justify-center">
                  <Zap size={20} className="text-emerald-400 mb-2" />
                  <span className="text-2xl font-black text-white">{Math.floor(systemHealth.latency)}ms</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Avg Latency</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* --- ROW 4: Live Activity Feed & Task Manager --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Live Activity Timeline */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:col-span-2 shadow-xl flex flex-col h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-200 flex items-center"><Activity className="mr-2 text-pink-400" size={20} /> Live Platform Activity</h3>
              <button className="text-sm text-blue-400 hover:underline">View Full Logs</button>
            </div>
            <div className="flex-1 overflow-y-auto pr-4 space-y-0 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
              {activityFeed.map((item, index) => (
                <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active mb-8">
                  {/* Timeline Node */}
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-slate-800 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110 ${
                    item.type === 'error' ? 'text-red-400 border-red-500/30' : 
                    item.type === 'success' ? 'text-emerald-400 border-emerald-500/30' : 
                    item.type === 'warning' ? 'text-yellow-400 border-yellow-500/30' : 'text-blue-400 border-blue-500/30'
                  }`}>
                    {item.type === 'error' ? <AlertTriangle size={16} /> : item.type === 'success' ? <CheckCircle2 size={16} /> : <Activity size={16} />}
                  </div>
                  {/* Card */}
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-950/50 p-4 rounded-xl border border-slate-800 shadow-sm transition-all group-hover:border-slate-600 group-hover:bg-slate-800/50">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-200 text-sm">{item.title}</span>
                      <span className="text-[10px] font-medium text-slate-500 bg-slate-900 px-2 py-0.5 rounded-full border border-slate-800">{item.time}</span>
                    </div>
                    <p className="text-xs text-slate-400 mb-2 line-clamp-2">{item.desc}</p>
                    <div className="flex items-center text-[10px] text-slate-500">
                      <div className="w-4 h-4 rounded-full bg-slate-800 mr-2 flex items-center justify-center text-[8px] text-white border border-slate-600">{item.user.charAt(0)}</div>
                      Action by: {item.user}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Admin Task Manager */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col h-[400px]">
            <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center"><CheckSquare className="mr-2 text-indigo-400" size={20} /> Admin Priority Tasks</h3>
            
            {/* Add Task Input */}
            <div className="mb-6 relative">
              <input 
                type="text" 
                value={newTask} 
                onChange={(e) => setNewTask(e.target.value)} 
                onKeyDown={handleAddTask}
                placeholder="Add a new task & press Enter..." 
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-xl pl-4 pr-24 py-3 outline-none focus:border-indigo-500 text-sm shadow-inner" 
              />
              <select 
                value={taskPriority} 
                onChange={(e) => setTaskPriority(e.target.value)}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-800 border-none text-xs text-slate-300 rounded p-1 outline-none appearance-none cursor-pointer"
              >
                <option>High</option><option>Medium</option><option>Low</option>
              </select>
            </div>

            {/* Task List */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {tasks.length === 0 ? (
                <div className="text-center text-slate-500 py-10">All caught up! No active tasks.</div>
              ) : (
                tasks.map(task => (
                  <div key={task.id} className={`group flex items-start space-x-3 p-3 rounded-xl border transition-all ${task.completed ? 'bg-slate-950/50 border-slate-800/50 opacity-60' : 'bg-slate-800/30 border-slate-700 hover:bg-slate-800/60'}`}>
                    <button onClick={() => toggleTask(task.id)} className={`mt-0.5 shrink-0 ${task.completed ? 'text-emerald-500' : 'text-slate-500 hover:text-indigo-400 transition-colors'}`}>
                      {task.completed ? <CheckCircle2 size={18} /> : <Circle size={18} />}
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'} break-words`}>{task.text}</p>
                      <span className={`text-[10px] uppercase font-bold mt-1 inline-block ${task.priority === 'High' ? 'text-red-400' : task.priority === 'Medium' ? 'text-yellow-400' : 'text-blue-400'}`}>
                        {task.priority} Priority
                      </span>
                    </div>
                    <button onClick={() => deleteTask(task.id)} className="shrink-0 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* --- ROW 5: Massive Interactive Data Table --- */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
          
          {/* Table Header & Controls */}
          <div className="p-6 border-b border-slate-800 bg-slate-800/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Shield className="mr-2 text-emerald-400" size={24} /> Academic Hierarchy Management</h3>
              <p className="text-sm text-slate-400 mt-1">Full control over {deptHeads.length} active Department Heads and their resource allocations.</p>
            </div>
            
            <div className="flex items-center space-x-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input 
                  type="text" 
                  value={tableSearch}
                  onChange={(e) => { setTableSearch(e.target.value); setCurrentPage(1); }}
                  placeholder="Search by ID, Name, or Dept..." 
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm"
                />
              </div>
              <button onClick={() => setShowAddHeadModal(true)} className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors shadow-lg shadow-blue-500/20 tooltip" title="Provision New Admin">
                <Plus size={20} />
              </button>
            </div>
          </div>

          {/* The Data Table */}
          <div className="overflow-x-auto min-h-[400px]">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider font-bold">
                  <th className="px-6 py-4 w-16">Profile</th>
                  <th className="px-6 py-4 cursor-pointer hover:text-white select-none group" onClick={() => handleSort('id')}>
                    User ID <span className="opacity-0 group-hover:opacity-100">{sortConfig.key === 'id' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span>
                  </th>
                  <th className="px-6 py-4 cursor-pointer hover:text-white select-none group" onClick={() => handleSort('name')}>
                    Full Name <span className="opacity-0 group-hover:opacity-100">{sortConfig.key === 'name' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span>
                  </th>
                  <th className="px-6 py-4 cursor-pointer hover:text-white select-none group" onClick={() => handleSort('dept')}>
                    Assigned Dept <span className="opacity-0 group-hover:opacity-100">{sortConfig.key === 'dept' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span>
                  </th>
                  <th className="px-6 py-4 cursor-pointer hover:text-white select-none group" onClick={() => handleSort('faculty')}>
                    Faculty <span className="opacity-0 group-hover:opacity-100">{sortConfig.key === 'faculty' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span>
                  </th>
                  <th className="px-6 py-4 cursor-pointer hover:text-white select-none group" onClick={() => handleSort('students')}>
                    Students <span className="opacity-0 group-hover:opacity-100">{sortConfig.key === 'students' ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '↕'}</span>
                  </th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {currentTableData.length > 0 ? currentTableData.map((head) => (
                  <tr key={head.id} className="hover:bg-slate-800/40 transition-colors group cursor-pointer" onClick={() => openProfile(head)}>
                    <td className="px-6 py-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${head.color} border border-slate-700 shadow-sm`}>
                        {head.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                      </div>
                    </td>
                    <td className="px-6 py-3 font-mono text-xs text-slate-500">{head.id}</td>
                    <td className="px-6 py-3 font-medium text-slate-200">{head.name}<br/><span className="text-[10px] text-slate-500 font-normal">{head.email}</span></td>
                    <td className="px-6 py-3">
                      <span className="px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-xs font-medium text-slate-300 shadow-inner">
                        {head.dept}
                      </span>
                    </td>
                    <td className="px-6 py-3 font-mono">{head.faculty}</td>
                    <td className="px-6 py-3">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-blue-400">{head.students.toLocaleString()}</span>
                        <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden hidden lg:block"><div className="bg-blue-500 h-full rounded-full" style={{width: `${(head.students/2100)*100}%`}}></div></div>
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <span className={`flex items-center text-xs font-medium ${head.status === 'Online' ? 'text-emerald-400' : head.status === 'Away' ? 'text-yellow-400' : 'text-slate-500'}`}>
                        <div className={`w-2 h-2 rounded-full mr-2 ${head.status === 'Online' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]' : head.status === 'Away' ? 'bg-yellow-400' : 'bg-slate-600'}`}></div>
                        {head.status}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-center">
                      <button onClick={(e) => { e.stopPropagation(); triggerToast(`Options menu for ${head.name} opened.`); }} className="p-2 text-slate-500 hover:text-white hover:bg-slate-700 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="8" className="px-6 py-16 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center">
                        <Search size={40} className="mb-4 opacity-30" />
                        <p className="text-lg">No administrators found matching "{tableSearch}"</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Pagination */}
          <div className="p-4 border-t border-slate-800 flex justify-between items-center bg-slate-900">
            <p className="text-xs text-slate-500 font-medium">
              Showing <span className="text-slate-300">{(currentPage - 1) * itemsPerPage + 1}</span> to <span className="text-slate-300">{Math.min(currentPage * itemsPerPage, sortedAndFilteredHeads.length)}</span> of <span className="text-slate-300">{sortedAndFilteredHeads.length}</span> records
            </p>
            <div className="flex space-x-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
              >
                <ChevronLeft size={16} /> <span className="ml-1 text-sm hidden sm:inline">Prev</span>
              </button>
              <div className="flex items-center justify-center px-4 bg-slate-950 border border-slate-800 rounded-lg text-sm text-slate-300 font-bold shadow-inner">
                {currentPage} / {totalPages || 1}
              </div>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages || totalPages === 0}
                className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
              >
                <span className="mr-1 text-sm hidden sm:inline">Next</span> <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* ============================================================================
          5. MODALS & OVERLAYS
      ============================================================================ */}

      {/* --- Add Dept Head Modal --- */}
      {showAddHeadModal && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[70] backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl animate-fade-in my-8">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/30 rounded-t-2xl">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Shield className="mr-2 text-blue-500" size={24} /> Provision Department Head</h3>
              <button onClick={() => setShowAddHeadModal(false)} className="text-slate-400 hover:text-white p-2 hover:bg-slate-800 rounded-full transition-colors"><X size={20} /></button>
            </div>
            
            <form onSubmit={handleAddDeptHead} className="p-6 space-y-5">
              <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-start space-x-3 mb-6">
                <AlertCircle className="text-blue-400 shrink-0 mt-0.5" size={18} />
                <p className="text-xs text-blue-200">Provisioning a new user here grants them automatic 'Org_Admin_Tier2' roles in the Django backend and sends a secure setup link.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Legal Full Name <span className="text-red-400">*</span></label>
                <input type="text" value={newHead.name} onChange={(e) => setNewHead({...newHead, name: e.target.value})} placeholder="e.g., Dr. Emmett Brown" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner" required />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Official Email Address</label>
                <input type="email" value={newHead.email} onChange={(e) => setNewHead({...newHead, email: e.target.value})} placeholder="Leave blank to auto-generate" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-inner" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Assign Academic Department <span className="text-red-400">*</span></label>
                <select value={newHead.dept} onChange={(e) => setNewHead({...newHead, dept: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none shadow-inner" required>
                  <option value="" disabled>Select Department Unit...</option>
                  <option>Computer Science</option>
                  <option>Business Admin</option>
                  <option>Engineering</option>
                  <option>Arts & Design</option>
                  <option>Physics</option>
                  <option>Medicine</option>
                </select>
              </div>
              
              <div className="pt-6 border-t border-slate-800 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowAddHeadModal(false)} className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-8 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-bold shadow-lg shadow-blue-500/30 flex items-center">
                  <CheckCircle2 size={18} className="mr-2" /> Provision User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- Advanced Export Wizard Modal --- */}
      {showExportModal && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[70] backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl animate-fade-in my-8 overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-emerald-900/20">
              <h3 className="text-2xl font-bold text-slate-100 flex items-center"><Download className="mr-3 text-emerald-400" size={28} /> Export Wizard</h3>
              <button onClick={() => setShowExportModal(false)} className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleExportSubmit} className="p-8 space-y-8">
              {/* Step 1: Format */}
              <div>
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">1. Output Format</h4>
                <div className="grid grid-cols-3 gap-4">
                  <label className={`flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${exportConfig.format === 'pdf' ? 'border-red-500 bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.15)]' : 'border-slate-700 bg-slate-950 hover:border-slate-600'}`}>
                    <input type="radio" name="format" className="sr-only" checked={exportConfig.format === 'pdf'} onChange={() => setExportConfig({...exportConfig, format: 'pdf'})} />
                    <FileText size={32} className={`mb-3 ${exportConfig.format === 'pdf' ? 'text-red-400' : 'text-slate-500'}`} />
                    <span className={`text-sm font-bold ${exportConfig.format === 'pdf' ? 'text-red-200' : 'text-slate-400'}`}>Secure PDF</span>
                  </label>
                  <label className={`flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${exportConfig.format === 'csv' ? 'border-emerald-500 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'border-slate-700 bg-slate-950 hover:border-slate-600'}`}>
                    <input type="radio" name="format" className="sr-only" checked={exportConfig.format === 'csv'} onChange={() => setExportConfig({...exportConfig, format: 'csv'})} />
                    <FileSpreadsheet size={32} className={`mb-3 ${exportConfig.format === 'csv' ? 'text-emerald-400' : 'text-slate-500'}`} />
                    <span className={`text-sm font-bold ${exportConfig.format === 'csv' ? 'text-emerald-200' : 'text-slate-400'}`}>Raw CSV Data</span>
                  </label>
                  <label className={`flex flex-col items-center justify-center p-4 border rounded-xl cursor-pointer transition-all ${exportConfig.format === 'json' ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'border-slate-700 bg-slate-950 hover:border-slate-600'}`}>
                    <input type="radio" name="format" className="sr-only" checked={exportConfig.format === 'json'} onChange={() => setExportConfig({...exportConfig, format: 'json'})} />
                    <Database size={32} className={`mb-3 ${exportConfig.format === 'json' ? 'text-blue-400' : 'text-slate-500'}`} />
                    <span className={`text-sm font-bold ${exportConfig.format === 'json' ? 'text-blue-200' : 'text-slate-400'}`}>API JSON</span>
                  </label>
                </div>
              </div>

              {/* Step 2: Content Selection */}
              <div>
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">2. Data Inclusions</h4>
                <div className="grid grid-cols-2 gap-3">
                  {Object.keys(exportConfig.sections).map(section => (
                    <label key={section} className="flex items-center space-x-3 p-3 bg-slate-950 border border-slate-800 rounded-lg cursor-pointer hover:bg-slate-800 transition-colors">
                      <input 
                        type="checkbox" 
                        checked={exportConfig.sections[section]} 
                        onChange={(e) => setExportConfig({...exportConfig, sections: {...exportConfig.sections, [section]: e.target.checked}})} 
                        className="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-600 focus:ring-emerald-500" 
                      />
                      <span className="text-sm text-slate-300 capitalize">{section} Data</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Step 3: Delivery Options */}
              <div>
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">3. Delivery Options</h4>
                <div className="space-y-4 bg-slate-950 p-5 rounded-xl border border-slate-800">
                  <label className="flex items-center justify-between cursor-pointer group">
                    <span className="text-sm text-slate-300 group-hover:text-white transition-colors flex items-center"><Shield size={16} className="mr-2 text-slate-500" /> Apply Confidential Watermark</span>
                    <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                      <input type="checkbox" checked={exportConfig.watermark} onChange={(e) => setExportConfig({...exportConfig, watermark: e.target.checked})} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 border-slate-700 appearance-none cursor-pointer transition-transform duration-200 ease-in-out" style={{ transform: exportConfig.watermark ? 'translateX(100%)' : 'translateX(0)', borderColor: exportConfig.watermark ? '#10b981' : '#334155' }}/>
                      <div className={`toggle-label block overflow-hidden h-5 rounded-full bg-slate-700 cursor-pointer transition-colors duration-200 ease-in-out ${exportConfig.watermark ? 'bg-emerald-500' : ''}`}></div>
                    </div>
                  </label>
                  
                  <div className="pt-4 border-t border-slate-800">
                    <label className="flex items-center space-x-3 cursor-pointer group mb-3">
                      <input type="checkbox" checked={exportConfig.scheduleEmail} onChange={(e) => setExportConfig({...exportConfig, scheduleEmail: e.target.checked})} className="w-4 h-4 rounded text-emerald-500 bg-slate-900 border-slate-600 focus:ring-emerald-500" />
                      <span className="text-sm text-slate-300 group-hover:text-white transition-colors flex items-center"><Mail size={16} className="mr-2 text-slate-500" /> Email report automatically</span>
                    </label>
                    {exportConfig.scheduleEmail && (
                      <div className="pl-7 animate-fade-in">
                        <input type="email" placeholder="Enter recipient email..." value={exportConfig.emailAddress} onChange={(e)=>setExportConfig({...exportConfig, emailAddress: e.target.value})} className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-4 py-2 outline-none focus:border-emerald-500 text-sm shadow-inner" required={exportConfig.scheduleEmail} />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-6 border-t border-slate-800 flex justify-end space-x-4">
                <button type="button" onClick={() => setShowExportModal(false)} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-colors font-bold shadow-lg shadow-emerald-500/30 flex items-center text-lg">
                  Execute Export Pipeline
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- Dept Head Drill-down Profile Drawer/Modal --- */}
      {showProfileModal && selectedProfile && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-end z-[80] backdrop-blur-sm transition-all duration-300">
          <div className="bg-slate-900 border-l border-slate-700 w-full max-w-md h-full shadow-2xl animate-fade-in-right flex flex-col">
            
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-800 relative bg-slate-800/20">
              <button onClick={() => setShowProfileModal(false)} className="absolute top-6 right-6 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"><X size={20} /></button>
              <div className="flex flex-col items-center mt-4">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center font-bold text-3xl ${selectedProfile.color} border-4 border-slate-800 shadow-xl mb-4 relative`}>
                  {selectedProfile.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                  <span className={`absolute bottom-0 right-1 w-5 h-5 rounded-full border-2 border-slate-900 ${selectedProfile.status === 'Online' ? 'bg-emerald-500' : selectedProfile.status === 'Away' ? 'bg-yellow-500' : 'bg-slate-500'}`}></span>
                </div>
                <h2 className="text-2xl font-bold text-white text-center">{selectedProfile.name}</h2>
                <p className="text-blue-400 font-medium text-sm mt-1">{selectedProfile.dept} Head</p>
                <div className="flex space-x-2 mt-4">
                  <button className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-md text-xs font-bold transition-colors flex items-center"><Mail size={14} className="mr-1"/> Message</button>
                  <button className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-md text-xs font-bold transition-colors flex items-center"><Edit size={14} className="mr-1"/> Edit User</button>
                </div>
              </div>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-center">
                  <p className="text-slate-500 text-xs uppercase font-bold tracking-wider mb-1">Managed Faculty</p>
                  <p className="text-2xl font-black text-slate-200">{selectedProfile.faculty}</p>
                </div>
                <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl text-center">
                  <p className="text-slate-500 text-xs uppercase font-bold tracking-wider mb-1">Total Students</p>
                  <p className="text-2xl font-black text-slate-200">{selectedProfile.students.toLocaleString()}</p>
                </div>
              </div>

              {/* Details List */}
              <div className="space-y-4 bg-slate-950 border border-slate-800 p-5 rounded-xl">
                <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2">User Details</h4>
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <span className="text-slate-500">System ID:</span>
                  <span className="col-span-2 font-mono text-slate-300">{selectedProfile.id}</span>
                  
                  <span className="text-slate-500">Email:</span>
                  <span className="col-span-2 text-blue-400 break-words">{selectedProfile.email}</span>
                  
                  <span className="text-slate-500">Joined:</span>
                  <span className="col-span-2 text-slate-300">{selectedProfile.joinDate}</span>
                  
                  <span className="text-slate-500">Auth Level:</span>
                  <span className="col-span-2"><span className="bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded text-xs border border-purple-500/30">Tier-2 Admin</span></span>
                </div>
              </div>

              {/* Quick Actions (Simulated) */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2 mb-3">Administrative Actions</h4>
                <button onClick={() => triggerToast(`Password reset link sent to ${selectedProfile.email}`, 'info')} className="w-full text-left px-4 py-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-sm text-slate-300 transition-colors flex justify-between items-center group">
                  Reset Password / 2FA <ChevronRight size={16} className="text-slate-600 group-hover:text-white" />
                </button>
                <button onClick={() => triggerToast('Permissions log generated successfully.', 'info')} className="w-full text-left px-4 py-3 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-sm text-slate-300 transition-colors flex justify-between items-center group">
                  View Access Logs <ChevronRight size={16} className="text-slate-600 group-hover:text-white" />
                </button>
                <button onClick={() => { triggerToast(`${selectedProfile.name}'s account suspended.`, 'error'); setShowProfileModal(false); }} className="w-full text-left px-4 py-3 bg-red-950/20 hover:bg-red-900/40 border border-red-900/50 rounded-lg text-sm text-red-400 transition-colors flex justify-between items-center mt-4 group">
                  Suspend Account <AlertTriangle size={16} className="opacity-50 group-hover:opacity-100" />
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}