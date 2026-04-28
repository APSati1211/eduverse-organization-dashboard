import React, { useState,  } from 'react';
import { 
  Building2, Plus, HardDrive, X, CheckCircle2, ChevronRight, 
  Users, DollarSign, Activity, Settings as SettingsIcon, 
  Cpu, Key, Database, Search, Filter, AlertTriangle,
  ArrowUpRight, ArrowDownRight, Clock, Mail, Phone, Trash2, Edit3,
  ShieldAlert, BookOpen, GraduationCap, FileText, ChevronLeft, Save
} from 'lucide-react';
import { 
  AreaChart, Area,  XAxis, YAxis, 
  CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, Cell
} from 'recharts';

// ============================================================================
// MASSIVE MOCK DATA SETS
// ============================================================================

const generateMockStaff = (deptId, count) => {
  const roles = ['Head of Department', 'Senior Professor', 'Associate Professor', 'Assistant Professor', 'Lecturer', 'Teaching Assistant', 'Lab Coordinator'];
  const statuses = ['Active', 'Active', 'Active', 'On Leave', 'Sabbatical'];
  return Array.from({ length: count }, (_, i) => ({
    id: `staff_${deptId}_${i}`,
    name: `Faculty Member ${i + 1}`,
    email: `faculty${i+1}.dept${deptId}@eduverse.com`,
    phone: `+1 (555) 019-${Math.floor(1000 + Math.random() * 9000)}`,
    role: i === 0 ? roles[0] : roles[Math.floor(Math.random() * (roles.length - 1)) + 1],
    joinDate: new Date(Date.now() - Math.floor(Math.random() * 100000000000)).toISOString().split('T')[0],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    courses: Math.floor(Math.random() * 5) + 1,
    performance: (Math.random() * 2 + 3).toFixed(1)
  }));
};

const budgetHistory = [
  { month: 'Jan', allocated: 50000, spent: 42000, projected: 45000 },
  { month: 'Feb', allocated: 50000, spent: 48000, projected: 46000 },
  { month: 'Mar', allocated: 50000, spent: 51000, projected: 48000 },
  { month: 'Apr', allocated: 55000, spent: 49000, projected: 52000 },
  { month: 'May', allocated: 55000, spent: 53000, projected: 53000 },
  { month: 'Jun', allocated: 55000, spent: 45000, projected: 50000 },
  { month: 'Jul', allocated: 60000, spent: 58000, projected: 55000 },
];

const initialDepartments = [
  { 
    id: 'dept_1', name: 'Computer Science', code: 'CS', head: 'Dr. Alan Turing', status: 'Active',
    color: 'text-blue-400', bg: 'bg-blue-500', iconBg: 'bg-blue-500/20',
    metrics: { students: 1240, faculty: 45, courses: 32, avgGrade: 84.5 },
    resources: { 
      storage: { allocated: 500, used: 345, unit: 'GB' },
      compute: { allocated: 10000, used: 8450, unit: 'Hours' },
      licenses: { allocated: 1500, used: 1240, unit: 'Seats' }
    },
    budget: { annual: 600000, spentYTD: 345000, status: 'On Track' },
    staff: generateMockStaff(1, 45)
  },
  { 
    id: 'dept_2', name: 'Business Administration', code: 'BUS', head: 'Prof. Mary Parker', status: 'Active',
    color: 'text-emerald-400', bg: 'bg-emerald-500', iconBg: 'bg-emerald-500/20',
    metrics: { students: 1850, faculty: 38, courses: 28, avgGrade: 88.2 },
    resources: { 
      storage: { allocated: 200, used: 140, unit: 'GB' },
      compute: { allocated: 2000, used: 1100, unit: 'Hours' },
      licenses: { allocated: 2000, used: 1850, unit: 'Seats' }
    },
    budget: { annual: 450000, spentYTD: 210000, status: 'Under Budget' },
    staff: generateMockStaff(2, 38)
  },
  { 
    id: 'dept_3', name: 'Mechanical Engineering', code: 'MECH', head: 'Dr. Robert Hooke', status: 'Warning',
    color: 'text-orange-400', bg: 'bg-orange-500', iconBg: 'bg-orange-500/20',
    metrics: { students: 850, faculty: 28, courses: 24, avgGrade: 76.4 },
    resources: { 
      storage: { allocated: 1000, used: 980, unit: 'GB' }, // High usage
      compute: { allocated: 15000, used: 14800, unit: 'Hours' }, // High usage
      licenses: { allocated: 900, used: 850, unit: 'Seats' }
    },
    budget: { annual: 800000, spentYTD: 750000, status: 'Over Budget' },
    staff: generateMockStaff(3, 28)
  },
  { 
    id: 'dept_4', name: 'Arts & Design', code: 'ART', head: 'Pending Assignment', status: 'Active',
    color: 'text-pink-400', bg: 'bg-pink-500', iconBg: 'bg-pink-500/20',
    metrics: { students: 620, faculty: 18, courses: 15, avgGrade: 92.1 },
    resources: { 
      storage: { allocated: 2000, used: 1650, unit: 'GB' },
      compute: { allocated: 1000, used: 450, unit: 'Hours' },
      licenses: { allocated: 700, used: 620, unit: 'Seats' }
    },
    budget: { annual: 350000, spentYTD: 180000, status: 'On Track' },
    staff: generateMockStaff(4, 18)
  },
  { 
    id: 'dept_5', name: 'Quantum Physics', code: 'PHY', head: 'Dr. Richard Feynman', status: 'Maintenance',
    color: 'text-purple-400', bg: 'bg-purple-500', iconBg: 'bg-purple-500/20',
    metrics: { students: 340, faculty: 12, courses: 8, avgGrade: 71.5 },
    resources: { 
      storage: { allocated: 500, used: 210, unit: 'GB' },
      compute: { allocated: 25000, used: 12000, unit: 'Hours' },
      licenses: { allocated: 400, used: 340, unit: 'Seats' }
    },
    budget: { annual: 900000, spentYTD: 410000, status: 'On Track' },
    staff: generateMockStaff(5, 12)
  }
];

// ============================================================================
// HELPER COMPONENTS
// ============================================================================

const ProgressBar = ({ value, max, colorClass, label, unit }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const isWarning = percentage > 85;
  const isCritical = percentage > 95;
  
  let barColor = colorClass;
  if (isCritical) barColor = 'bg-red-500';
  else if (isWarning) barColor = 'bg-orange-500';

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-1">
        <span className="text-xs text-slate-400 font-medium">{label}</span>
        <span className="text-xs font-mono text-slate-300">{value} / {max} {unit}</span>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700/50">
        <div 
          className={`${barColor} h-full rounded-full transition-all duration-1000 ease-out`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

const MetricCard = ({ title, value, subtitle, icon: Icon, trend, trendValue, color }) => (
  <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors shadow-lg shadow-black/20">
    <div className="flex justify-between items-start mb-2">
      <p className="text-slate-400 text-sm font-medium">{title}</p>
      <div className={`p-2 rounded-lg bg-${color}-500/10 text-${color}-400`}>
        <Icon size={18} />
      </div>
    </div>
    <h3 className="text-2xl font-bold text-slate-100 mb-1">{value}</h3>
    <div className="flex items-center justify-between">
      <p className="text-xs text-slate-500">{subtitle}</p>
      {trend && (
        <span className={`text-xs font-medium flex items-center ${trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
          {trend === 'up' ? <ArrowUpRight size={14} className="mr-0.5"/> : <ArrowDownRight size={14} className="mr-0.5"/>}
          {trendValue}
        </span>
      )}
    </div>
  </div>
);

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function DepartmentManagement() {
  // --- View States ---
  const [viewState, setViewState] = useState('list'); // 'list' | 'detail'
  const [selectedDeptId, setSelectedDeptId] = useState(null);
  const [detailTab, setDetailTab] = useState('overview'); // 'overview' | 'resources' | 'personnel' | 'settings'

  // --- Data States ---
  const [departments, setDepartments] = useState(initialDepartments);
  const [notification, setNotification] = useState({ show: false, msg: '', type: 'success' });
  const [searchQuery, setSearchQuery] = useState('');
  
  // --- Modal States ---
  const [modals, setModals] = useState({
    create: false,
    editBudget: false,
    allocateResource: false,
    addStaff: false
  });

  // --- Wizard State (Create Dept) ---
  const [wizardStep, setWizardStep] = useState(1);
  const [newDeptForm, setNewDeptForm] = useState({
    name: '', code: '', head: '', color: 'blue', 
    storage: 100, compute: 1000, budget: 100000
  });

  // --- Pagination State (Personnel Table) ---
  const [currentPage, setCurrentPage] = useState(1);
  const staffPerPage = 10;

  // --- Derived State ---
  const selectedDept = departments.find(d => d.id === selectedDeptId);
  const filteredDepartments = departments.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // --- Handlers ---
  const showToast = (msg, type = 'success') => {
    setNotification({ show: true, msg, type });
    setTimeout(() => setNotification({ show: false, msg: '', type: 'success' }), 4000);
  };

  const openDetailView = (id) => {
    setSelectedDeptId(id);
    setDetailTab('overview');
    setViewState('detail');
  };

  const closeDetailView = () => {
    setViewState('list');
    setSelectedDeptId(null);
  };

  const toggleModal = (modalName, state) => {
    setModals(prev => ({ ...prev, [modalName]: state }));
    if (!state && modalName === 'create') {
      setWizardStep(1); // Reset wizard on close
      setNewDeptForm({ name: '', code: '', head: '', color: 'blue', storage: 100, compute: 1000, budget: 100000 });
    }
  };

  const handleCreateDepartment = (e) => {
    e.preventDefault();
    if (wizardStep < 3) {
      setWizardStep(prev => prev + 1);
      return;
    }

    const newDept = {
      id: `dept_${Date.now()}`,
      name: newDeptForm.name,
      code: newDeptForm.code.toUpperCase(),
      head: newDeptForm.head || 'Pending Assignment',
      status: 'Active',
      color: `text-${newDeptForm.color}-400`,
      bg: `bg-${newDeptForm.color}-500`,
      iconBg: `bg-${newDeptForm.color}-500/20`,
      metrics: { students: 0, faculty: 0, courses: 0, avgGrade: 0 },
      resources: {
        storage: { allocated: newDeptForm.storage, used: 0, unit: 'GB' },
        compute: { allocated: newDeptForm.compute, used: 0, unit: 'Hours' },
        licenses: { allocated: 50, used: 0, unit: 'Seats' }
      },
      budget: { annual: newDeptForm.budget, spentYTD: 0, status: 'On Track' },
      staff: []
    };

    setDepartments([newDept, ...departments]);
    toggleModal('create', false);
    showToast(`${newDept.name} Department provisioned successfully.`);
  };

  const handleDeleteDepartment = (id, name) => {
    if(window.confirm(`CRITICAL WARNING: Are you sure you want to permanently delete the ${name} department? This will orphan all associated courses and staff.`)) {
      setDepartments(departments.filter(d => d.id !== id));
      closeDetailView();
      showToast(`${name} department has been archived.`, 'error');
    }
  };

  const handleUpdateBudget = (e) => {
    e.preventDefault();
    showToast('Budget allocation updated for fiscal year.');
    toggleModal('editBudget', false);
  };

  // ============================================================================
  // RENDER: LIST VIEW
  // ============================================================================
  
  const renderListView = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search departments or codes..." 
            className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <div className="flex space-x-3 w-full md:w-auto">
          <button className="px-4 py-2.5 bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 rounded-lg flex items-center space-x-2 transition-colors flex-1 md:flex-none justify-center">
            <Filter size={18} /> <span>Filters</span>
          </button>
          <button 
            onClick={() => toggleModal('create', true)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center space-x-2 transition-colors shadow-lg shadow-blue-500/20 flex-1 md:flex-none justify-center font-medium"
          >
            <Plus size={18} /> <span className="whitespace-nowrap">New Department</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDepartments.map(dept => (
          <div 
            key={dept.id} 
            onClick={() => openDetailView(dept.id)}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-slate-600 transition-all duration-300 cursor-pointer group hover:shadow-xl hover:shadow-black/40 relative overflow-hidden"
          >
            {/* Background Accent Gradient */}
            <div className={`absolute top-0 right-0 w-32 h-32 ${dept.bg} rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none`}></div>

            <div className="flex justify-between items-start mb-5 relative z-10">
              <div className="flex items-center space-x-4">
                <div className={`p-3 ${dept.iconBg} rounded-xl shadow-inner`}>
                  <Building2 className={dept.color} size={28} />
                </div>
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{dept.name}</h3>
                  </div>
                  <span className="px-2 py-0.5 bg-slate-800 text-slate-400 border border-slate-700 rounded text-xs font-mono font-medium">{dept.code}</span>
                </div>
              </div>
              <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full border ${
                dept.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                dept.status === 'Warning' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' : 
                'bg-slate-800 text-slate-400 border-slate-700'
              }`}>
                {dept.status}
              </span>
            </div>
            
            <div className="space-y-4 relative z-10">
              <div className="flex items-center text-sm text-slate-400 bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/50">
                <Users size={16} className="mr-2 text-slate-500" />
                <span className="font-medium mr-1">Head:</span> {dept.head}
              </div>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-800/50">
                <div>
                  <p className="text-xs text-slate-500 mb-1 font-medium uppercase">Total Students</p>
                  <p className="text-lg font-bold text-slate-200 flex items-center">
                    {dept.metrics.students.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1 font-medium uppercase">Annual Budget</p>
                  <p className="text-lg font-bold text-slate-200 font-mono flex items-center">
                    ${(dept.budget.annual / 1000).toFixed(0)}k
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <ProgressBar 
                  label="Cloud Storage Usage" 
                  value={dept.resources.storage.used} 
                  max={dept.resources.storage.allocated} 
                  unit={dept.resources.storage.unit}
                  colorClass={dept.bg} 
                />
                <ProgressBar 
                  label="Compute Allocation" 
                  value={dept.resources.compute.used} 
                  max={dept.resources.compute.allocated} 
                  unit={dept.resources.compute.unit}
                  colorClass={dept.bg} 
                />
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center text-sm text-slate-500 group-hover:text-blue-400 transition-colors relative z-10">
              <span>View Department Dashboard</span>
              <ChevronRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
        
        {/* Empty State */}
        {filteredDepartments.length === 0 && (
          <div className="col-span-full py-16 flex flex-col items-center justify-center bg-slate-900 border-2 border-dashed border-slate-800 rounded-2xl">
            <Building2 size={48} className="text-slate-600 mb-4" />
            <h3 className="text-xl font-bold text-slate-300 mb-2">No departments found</h3>
            <p className="text-slate-500 text-sm max-w-md text-center">We couldn't find any departments matching your search query. Try adjusting your filters or create a new one.</p>
            <button onClick={() => setSearchQuery('')} className="mt-4 text-blue-400 hover:underline">Clear Search</button>
          </div>
        )}
      </div>
    </div>
  );

  // ============================================================================
  // RENDER: DETAIL VIEW (THE MASSIVE DASHBOARD)
  // ============================================================================

  const renderDetailView = () => {
    if (!selectedDept) return null;

    // Pagination Logic for Personnel Tab
    const indexOfLastStaff = currentPage * staffPerPage;
    const indexOfFirstStaff = indexOfLastStaff - staffPerPage;
    const currentStaff = selectedDept.staff.slice(indexOfFirstStaff, indexOfLastStaff);
    const totalPages = Math.ceil(selectedDept.staff.length / staffPerPage);

    return (
      <div className="space-y-6 animate-fade-in pb-12">
        {/* Breadcrumb & Header */}
        <div className="flex items-center text-sm text-slate-400 mb-2">
          <button onClick={closeDetailView} className="hover:text-blue-400 transition-colors flex items-center">
            <Building2 size={14} className="mr-1"/> Departments
          </button>
          <ChevronRight size={14} className="mx-2" />
          <span className="text-slate-200 font-medium">{selectedDept.name}</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className={`absolute top-0 right-0 w-64 h-64 ${selectedDept.bg} rounded-full blur-[100px] opacity-10 pointer-events-none`}></div>
          <div className="flex items-center space-x-5 relative z-10">
            <div className={`p-4 ${selectedDept.iconBg} rounded-2xl shadow-inner border border-white/5`}>
              <Building2 className={selectedDept.color} size={40} />
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-1">
                <h1 className="text-3xl font-bold text-slate-100">{selectedDept.name}</h1>
                <span className="px-2.5 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 rounded text-sm font-mono">{selectedDept.code}</span>
              </div>
              <p className="text-slate-400 flex items-center text-sm">
                <Users size={14} className="mr-1.5" /> Department Head: <strong className="text-slate-200 ml-1">{selectedDept.head}</strong>
              </p>
            </div>
          </div>
          <div className="flex space-x-3 relative z-10 w-full md:w-auto">
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg flex items-center space-x-2 transition-colors flex-1 md:flex-none justify-center">
              <Mail size={16} /> <span>Contact Head</span>
            </button>
            <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg flex items-center space-x-2 transition-colors flex-1 md:flex-none justify-center">
              <FileText size={16} /> <span>Generate Report</span>
            </button>
          </div>
        </div>

        {/* Deep Dive Tabs */}
        <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-800 sticky top-0 bg-[#0A0F1C] z-40 pt-2">
          {[
            { id: 'overview', label: 'Overview & KPIs', icon: Activity },
            { id: 'resources', label: 'Resources & Budget', icon: Database },
            { id: 'personnel', label: 'Personnel Roster', icon: Users },
            { id: 'settings', label: 'Department Settings', icon: SettingsIcon }
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setDetailTab(tab.id)}
              className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 flex items-center whitespace-nowrap ${
                detailTab === tab.id ? 'border-blue-500 text-blue-400 bg-blue-500/5' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <tab.icon size={16} className="mr-2" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: OVERVIEW */}
        {detailTab === 'overview' && (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <MetricCard title="Enrolled Students" value={selectedDept.metrics.students.toLocaleString()} subtitle="Active this semester" icon={GraduationCap} trend="up" trendValue="8.4%" color="blue" />
              <MetricCard title="Active Faculty" value={selectedDept.metrics.faculty} subtitle="Teaching & Research" icon={Users} trend="up" trendValue="2.1%" color="purple" />
              <MetricCard title="Course Offerings" value={selectedDept.metrics.courses} subtitle="Published to catalog" icon={BookOpen} trend="up" trendValue="5.0%" color="emerald" />
              <MetricCard title="Avg. Student Grade" value={`${selectedDept.metrics.avgGrade}%`} subtitle="Department-wide mastery" icon={Activity} trend={selectedDept.metrics.avgGrade > 80 ? 'up' : 'down'} trendValue="1.2%" color="orange" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Activity Timeline */}
              <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-bold text-slate-100 flex items-center"><Clock className="mr-2 text-slate-400" size={20} /> Department Activity Log</h2>
                  <button className="text-sm text-blue-400 hover:underline">View All</button>
                </div>
                <div className="space-y-6">
                  {/* Mock Timeline Items */}
                  <div className="flex relative">
                    <div className="w-10 flex flex-col items-center mr-4">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center z-10 ring-4 ring-slate-900"><CheckCircle2 size={16} /></div>
                      <div className="w-px h-full bg-slate-800 mt-2 absolute top-8 bottom-[-24px]"></div>
                    </div>
                    <div className="pb-2">
                      <h4 className="text-slate-200 font-medium">Midterm Grades Published</h4>
                      <p className="text-sm text-slate-500 mt-1">Prof. Davis published grades for CS-301. Average score: 82%.</p>
                      <span className="text-xs text-slate-600 mt-2 block">2 hours ago</span>
                    </div>
                  </div>
                  <div className="flex relative">
                    <div className="w-10 flex flex-col items-center mr-4">
                      <div className="w-8 h-8 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center z-10 ring-4 ring-slate-900"><AlertTriangle size={16} /></div>
                      <div className="w-px h-full bg-slate-800 mt-2 absolute top-8 bottom-[-24px]"></div>
                    </div>
                    <div className="pb-2">
                      <h4 className="text-slate-200 font-medium">Storage Capacity Warning</h4>
                      <p className="text-sm text-slate-500 mt-1">Department storage has exceeded 90% of allocated quota.</p>
                      <span className="text-xs text-slate-600 mt-2 block">Yesterday, 14:30</span>
                    </div>
                  </div>
                  <div className="flex relative">
                    <div className="w-10 flex flex-col items-center mr-4">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center z-10 ring-4 ring-slate-900"><Users size={16} /></div>
                    </div>
                    <div className="pb-2">
                      <h4 className="text-slate-200 font-medium">New Faculty Onboarded</h4>
                      <p className="text-sm text-slate-500 mt-1">Dr. Emily Chen joined as Assistant Professor.</p>
                      <span className="text-xs text-slate-600 mt-2 block">Oct 12, 2025</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Info Card */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
                <h2 className="text-lg font-bold text-slate-100 mb-6 flex items-center"><Building2 className="mr-2 text-slate-400" size={20} /> Department Info</h2>
                <div className="space-y-4 flex-1">
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Department Code</p>
                    <p className="text-lg font-mono text-slate-200">{selectedDept.code}</p>
                  </div>
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-1">Creation Date</p>
                    <p className="text-base text-slate-200">August 15, 2022</p>
                  </div>
                  <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-2">Location</p>
                    <p className="text-sm text-slate-300 flex items-center"><Building2 size={14} className="mr-2 text-slate-500"/> Science Building, Block B</p>
                    <p className="text-sm text-slate-300 flex items-center mt-2"><Phone size={14} className="mr-2 text-slate-500"/> +1 (555) 019-3392</p>
                    <p className="text-sm text-slate-300 flex items-center mt-2"><Mail size={14} className="mr-2 text-slate-500"/> admin.{selectedDept.code.toLowerCase()}@eduverse.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: RESOURCES & BUDGET */}
        {detailTab === 'resources' && (
          <div className="space-y-6 animate-fade-in">
            {/* Budget Section */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-100 flex items-center"><DollarSign className="mr-2 text-emerald-400" size={24} /> Financial Overview (YTD)</h2>
                  <p className="text-sm text-slate-400 mt-1">Annual Budget tracking and expenditure projections.</p>
                </div>
                <button 
                  onClick={() => toggleModal('editBudget', true)}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/20 rounded-lg flex items-center transition-colors text-sm font-medium"
                >
                  <Edit3 size={16} className="mr-2"/> Adjust Budget
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl">
                  <p className="text-sm text-slate-500 mb-1">Total Annual Budget</p>
                  <p className="text-3xl font-bold text-slate-100 font-mono">${selectedDept.budget.annual.toLocaleString()}</p>
                </div>
                <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl">
                  <p className="text-sm text-slate-500 mb-1">YTD Expenditure</p>
                  <p className="text-3xl font-bold text-slate-100 font-mono">${selectedDept.budget.spentYTD.toLocaleString()}</p>
                </div>
                <div className="p-5 bg-slate-950 border border-slate-800 rounded-xl">
                  <p className="text-sm text-slate-500 mb-1">Remaining Balance</p>
                  <p className="text-3xl font-bold text-emerald-400 font-mono">${(selectedDept.budget.annual - selectedDept.budget.spentYTD).toLocaleString()}</p>
                </div>
              </div>

              {/* Budget Chart */}
              <div className="h-80 w-full border border-slate-800 rounded-xl p-4 bg-[#0A0F1C]">
                <ResponsiveContainer>
                  <AreaChart data={budgetHistory} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorProj" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#64748b" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="month" stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                    <YAxis stroke="#64748b" tick={{fill: '#64748b'}} axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                    <RechartsTooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                      formatter={(value) => `$${value.toLocaleString()}`}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Area type="monotone" dataKey="spent" name="Actual Spend" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorSpent)" />
                    <Area type="monotone" dataKey="projected" name="Projected Spend" stroke="#64748b" strokeWidth={2} strokeDasharray="5 5" fillOpacity={1} fill="url(#colorProj)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Cloud IT Resources */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-xl font-bold text-slate-100 flex items-center"><Database className="mr-2 text-blue-400" size={24} /> IT Infrastructure & Cloud Limits</h2>
                  <p className="text-sm text-slate-400 mt-1">Manage storage quotas, computing clusters, and software licenses.</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center transition-colors text-sm font-medium shadow-lg shadow-blue-500/20">
                  Request Quota Increase
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Storage */}
                <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><HardDrive size={64} className="text-blue-500"/></div>
                  <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center relative z-10"><HardDrive size={18} className="mr-2 text-blue-400"/> File Storage</h3>
                  <div className="relative z-10">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-3xl font-bold text-slate-100 font-mono">{selectedDept.resources.storage.used} <span className="text-lg text-slate-500 font-sans font-normal">{selectedDept.resources.storage.unit}</span></span>
                      <span className="text-sm text-slate-400">of {selectedDept.resources.storage.allocated} {selectedDept.resources.storage.unit}</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3 mb-2">
                      <div className="bg-blue-500 h-3 rounded-full" style={{ width: `${(selectedDept.resources.storage.used / selectedDept.resources.storage.allocated) * 100}%` }}></div>
                    </div>
                    <p className="text-xs text-slate-500 text-right">{((selectedDept.resources.storage.used / selectedDept.resources.storage.allocated) * 100).toFixed(1)}% utilized</p>
                  </div>
                </div>

                {/* Compute */}
                <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Cpu size={64} className="text-purple-500"/></div>
                  <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center relative z-10"><Cpu size={18} className="mr-2 text-purple-400"/> Compute Hours</h3>
                  <div className="relative z-10">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-3xl font-bold text-slate-100 font-mono">{selectedDept.resources.compute.used.toLocaleString()} <span className="text-lg text-slate-500 font-sans font-normal">Hrs</span></span>
                      <span className="text-sm text-slate-400">of {selectedDept.resources.compute.allocated.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3 mb-2">
                      <div className="bg-purple-500 h-3 rounded-full" style={{ width: `${(selectedDept.resources.compute.used / selectedDept.resources.compute.allocated) * 100}%` }}></div>
                    </div>
                    <p className="text-xs text-slate-500 text-right">{((selectedDept.resources.compute.used / selectedDept.resources.compute.allocated) * 100).toFixed(1)}% utilized</p>
                  </div>
                </div>

                {/* Licenses */}
                <div className="p-6 bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Key size={64} className="text-orange-500"/></div>
                  <h3 className="text-lg font-bold text-slate-200 mb-6 flex items-center relative z-10"><Key size={18} className="mr-2 text-orange-400"/> Pro Licenses</h3>
                  <div className="relative z-10">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-3xl font-bold text-slate-100 font-mono">{selectedDept.resources.licenses.used} <span className="text-lg text-slate-500 font-sans font-normal">Seats</span></span>
                      <span className="text-sm text-slate-400">of {selectedDept.resources.licenses.allocated}</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-3 mb-2">
                      <div className="bg-orange-500 h-3 rounded-full" style={{ width: `${(selectedDept.resources.licenses.used / selectedDept.resources.licenses.allocated) * 100}%` }}></div>
                    </div>
                    <p className="text-xs text-slate-500 text-right">{((selectedDept.resources.licenses.used / selectedDept.resources.licenses.allocated) * 100).toFixed(1)}% utilized</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PERSONNEL ROSTER */}
        {detailTab === 'personnel' && (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden animate-fade-in flex flex-col">
            <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-slate-100 flex items-center"><Users className="mr-2 text-blue-400" size={24} /> Faculty & Staff Roster</h2>
                <p className="text-sm text-slate-400 mt-1">Manage personnel assigned to this department.</p>
              </div>
              <div className="flex space-x-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                  <input type="text" placeholder="Search staff..." className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm" />
                </div>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center transition-colors text-sm font-medium shadow-lg shadow-blue-500/20 whitespace-nowrap">
                  <Plus size={16} className="mr-2" /> Add Staff
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="bg-slate-950/50 text-slate-400 border-b border-slate-800 uppercase tracking-wider text-xs">
                    <th className="px-6 py-4 font-semibold">Name / Contact</th>
                    <th className="px-6 py-4 font-semibold">Role</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Active Courses</th>
                    <th className="px-6 py-4 font-semibold">Performance</th>
                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50 text-slate-300">
                  {currentStaff.map((member) => (
                    <tr key={member.id} className="hover:bg-slate-800/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-inner ${member.role.includes('Head') ? 'bg-gradient-to-br from-purple-500 to-indigo-600' : 'bg-slate-700'}`}>
                            {member.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-200">{member.name}</p>
                            <p className="text-xs text-slate-500 font-mono mt-0.5">{member.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded text-xs font-medium border ${member.role.includes('Head') ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 'bg-slate-800 text-slate-300 border-slate-700'}`}>
                          {member.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className={`w-2 h-2 rounded-full mr-2 ${member.status === 'Active' ? 'bg-emerald-500' : member.status === 'On Leave' ? 'bg-orange-500' : 'bg-slate-500'}`}></div>
                          {member.status}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono">{member.courses}</td>
                      <td className="px-6 py-4">
                        <span className={`font-bold ${parseFloat(member.performance) >= 4.5 ? 'text-emerald-400' : parseFloat(member.performance) < 3.5 ? 'text-red-400' : 'text-yellow-400'}`}>
                          {member.performance} / 5.0
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded transition-colors tooltip" title="Edit Staff"><Edit3 size={16} /></button>
                        <button className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors tooltip" title="Remove from Dept"><Trash2 size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <div className="p-4 border-t border-slate-800 flex justify-between items-center bg-slate-950/30">
              <p className="text-xs text-slate-500">Showing {indexOfFirstStaff + 1} to {Math.min(indexOfLastStaff, selectedDept.staff.length)} of {selectedDept.staff.length} staff members</p>
              <div className="flex space-x-1">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200 disabled:opacity-50 transition-colors"
                >
                  <ChevronLeft size={16} />
                </button>
                <div className="flex items-center px-4 text-sm text-slate-300 font-medium">Page {currentPage} of {totalPages}</div>
                <button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200 disabled:opacity-50 transition-colors"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SETTINGS & DANGER ZONE */}
        {detailTab === 'settings' && (
          <div className="space-y-6 animate-fade-in">
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 lg:p-8">
              <h2 className="text-xl font-bold text-slate-100 flex items-center mb-6"><SettingsIcon className="mr-2 text-slate-400" size={24} /> Department Configuration</h2>
              
              <div className="space-y-8 max-w-3xl">
                {/* Form Group */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-800">
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-1">Department Name</label>
                    <input type="text" defaultValue={selectedDept.name} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-300 mb-1">Department Code</label>
                    <input type="text" defaultValue={selectedDept.code} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors font-mono" />
                  </div>
                </div>

                {/* Toggles */}
                <div className="space-y-4 pb-8 border-b border-slate-800">
                  <h3 className="text-md font-semibold text-slate-200 mb-4">Academic Policies</h3>
                  
                  <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">Enforce Strict Grading Curve</h4>
                      <p className="text-xs text-slate-500 mt-1">Limits the percentage of A grades given across all courses in this department.</p>
                    </div>
                    {/* CSS Toggle Switch */}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" value="" className="sr-only peer" />
                      <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl">
                    <div>
                      <h4 className="text-sm font-bold text-slate-200">AI Proctoring Mandatory</h4>
                      <p className="text-xs text-slate-500 mt-1">Requires webcam and screen monitoring for all final exams in this department.</p>
                    </div>
                    {/* CSS Toggle Switch */}
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button onClick={() => showToast('Settings saved successfully')} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center transition-colors font-medium shadow-lg shadow-blue-500/20">
                    <Save size={18} className="mr-2" /> Save Configuration
                  </button>
                </div>
              </div>
            </div>

            {/* DANGER ZONE */}
            <div className="bg-red-950/20 border border-red-500/30 rounded-2xl p-6 lg:p-8">
              <h2 className="text-xl font-bold text-red-400 flex items-center mb-2"><ShieldAlert className="mr-2" size={24} /> Danger Zone</h2>
              <p className="text-sm text-red-200/70 mb-6 max-w-3xl">Actions below are destructive and cannot be easily reversed. Proceed with extreme caution.</p>
              
              <div className="p-5 border border-red-500/30 bg-red-950/40 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h4 className="text-slate-100 font-bold">Archive Department</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xl">Hides the department from active views and suspends all courses. Data is retained for compliance.</p>
                </div>
                <button className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg transition-colors text-sm font-medium whitespace-nowrap">
                  Archive Dept
                </button>
              </div>

              <div className="p-5 border border-red-500/50 bg-red-900/20 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mt-4">
                <div>
                  <h4 className="text-slate-100 font-bold">Permanently Delete Department</h4>
                  <p className="text-xs text-red-300 mt-1 max-w-xl">Irreversibly deletes the department, orphans all associated faculty, and removes all resource allocations.</p>
                </div>
                <button 
                  onClick={() => handleDeleteDepartment(selectedDept.id, selectedDept.name)}
                  className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors text-sm font-bold shadow-lg shadow-red-600/30 whitespace-nowrap"
                >
                  Delete Dept
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ============================================================================
  // RENDER: MODALS
  // ============================================================================

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto min-h-screen relative font-sans">
      
      {/* Toast Notification Container */}
      {notification.show && (
        <div className={`fixed top-8 right-8 px-5 py-4 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in z-[100] border ${
          notification.type === 'error' ? 'bg-red-950/90 border-red-500/50 text-red-200' : 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
        }`}>
          {notification.type === 'error' ? <AlertTriangle size={20} className="text-red-400" /> : <CheckCircle2 size={20} className="text-emerald-400" />}
          <span className="font-medium">{notification.msg}</span>
        </div>
      )}

      {/* Main View Router */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-100 mb-1 flex items-center">
          <Building2 className="mr-3 text-blue-500" size={32} /> 
          Department Management
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          Define organizational units, monitor IT infrastructure quotas, allocate annual budgets, and manage faculty personnel.
        </p>
      </div>

      {viewState === 'list' ? renderListView() : renderDetailView()}

      {/* --- MODAL: CREATE DEPARTMENT WIZARD --- */}
      {modals.create && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl my-8">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/20 rounded-t-2xl">
              <h3 className="text-2xl font-bold text-slate-100 flex items-center"><Building2 className="mr-2 text-blue-500" /> Provision New Department</h3>
              <button onClick={() => toggleModal('create', false)} className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"><X size={24} /></button>
            </div>
            
            {/* Wizard Progress Bar */}
            <div className="px-6 pt-6">
              <div className="flex justify-between items-center relative">
                <div className="absolute left-0 top-1/2 w-full h-1 bg-slate-800 -z-10 -translate-y-1/2"></div>
                <div className={`absolute left-0 top-1/2 h-1 bg-blue-500 -z-10 -translate-y-1/2 transition-all duration-300`} style={{ width: wizardStep === 1 ? '0%' : wizardStep === 2 ? '50%' : '100%' }}></div>
                
                {[1, 2, 3].map(step => (
                  <div key={step} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-4 border-slate-900 transition-colors ${
                    wizardStep >= step ? 'bg-blue-500 text-white' : 'bg-slate-700 text-slate-400'
                  }`}>
                    {step}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-slate-400 font-medium">
                <span>Basic Info</span>
                <span>Resources</span>
                <span>Assignment</span>
              </div>
            </div>

            <form onSubmit={handleCreateDepartment} className="p-6">
              <div className="min-h-[300px]">
                {/* STEP 1 */}
                {wizardStep === 1 && (
                  <div className="space-y-5 animate-fade-in">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Department Full Name</label>
                      <input type="text" value={newDeptForm.name} onChange={(e) => setNewDeptForm({...newDeptForm, name: e.target.value})} placeholder="e.g., Aerospace Engineering" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Short Code</label>
                      <input type="text" value={newDeptForm.code} onChange={(e) => setNewDeptForm({...newDeptForm, code: e.target.value})} placeholder="e.g., AERO" maxLength="6" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors font-mono uppercase" required />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Theme Color (For Dashboard UI)</label>
                      <div className="flex space-x-3">
                        {['blue', 'emerald', 'purple', 'orange', 'pink', 'red'].map(color => (
                          <div 
                            key={color} 
                            onClick={() => setNewDeptForm({...newDeptForm, color})}
                            className={`w-10 h-10 rounded-full bg-${color}-500 cursor-pointer flex items-center justify-center transition-transform ${newDeptForm.color === color ? 'ring-4 ring-white/20 scale-110' : 'opacity-50 hover:opacity-100'}`}
                          >
                            {newDeptForm.color === color && <CheckCircle2 size={16} className="text-white" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {wizardStep === 2 && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl">
                      <label className="flex justify-between text-sm font-medium text-slate-300 mb-2">
                        <span className="flex items-center"><HardDrive size={16} className="mr-2 text-blue-400" /> Storage Quota</span>
                        <span className="font-mono text-blue-400">{newDeptForm.storage} GB</span>
                      </label>
                      <input type="range" min="50" max="5000" step="50" value={newDeptForm.storage} onChange={(e) => setNewDeptForm({...newDeptForm, storage: parseInt(e.target.value)})} className="w-full accent-blue-500" />
                    </div>
                    
                    <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl">
                      <label className="flex justify-between text-sm font-medium text-slate-300 mb-2">
                        <span className="flex items-center"><Cpu size={16} className="mr-2 text-purple-400" /> Compute Hours (Monthly)</span>
                        <span className="font-mono text-purple-400">{newDeptForm.compute.toLocaleString()} Hrs</span>
                      </label>
                      <input type="range" min="500" max="50000" step="500" value={newDeptForm.compute} onChange={(e) => setNewDeptForm({...newDeptForm, compute: parseInt(e.target.value)})} className="w-full accent-purple-500" />
                    </div>

                    <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl">
                      <label className="flex justify-between text-sm font-medium text-slate-300 mb-2">
                        <span className="flex items-center"><DollarSign size={16} className="mr-2 text-emerald-400" /> Annual Budget</span>
                        <span className="font-mono text-emerald-400">${newDeptForm.budget.toLocaleString()}</span>
                      </label>
                      <input type="range" min="10000" max="2000000" step="10000" value={newDeptForm.budget} onChange={(e) => setNewDeptForm({...newDeptForm, budget: parseInt(e.target.value)})} className="w-full accent-emerald-500" />
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {wizardStep === 3 && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="p-5 border border-blue-500/30 bg-blue-500/5 rounded-xl mb-6">
                      <h4 className="text-blue-400 font-bold flex items-center mb-2"><ShieldAlert size={18} className="mr-2" /> Access Control</h4>
                      <p className="text-sm text-slate-400">Assigning a Department Head will automatically trigger an invitation email and provision their Admin LMS Dashboard.</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1.5">Assign Department Head (Optional)</label>
                      <select 
                        value={newDeptForm.head} 
                        onChange={(e) => setNewDeptForm({...newDeptForm, head: e.target.value})} 
                        className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition-colors appearance-none"
                      >
                        <option value="">Leave unassigned for now</option>
                        <option value="Dr. Sarah Connor">Dr. Sarah Connor (Existing Faculty)</option>
                        <option value="Prof. James Webb">Prof. James Webb (Existing Faculty)</option>
                        <option value="Invite New User...">+ Invite New User via Email</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="pt-6 border-t border-slate-800 flex justify-between items-center mt-4">
                {wizardStep > 1 ? (
                  <button type="button" onClick={() => setWizardStep(prev => prev - 1)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Back</button>
                ) : <div></div>}
                
                <button type="submit" disabled={wizardStep === 1 && !newDeptForm.name} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-bold shadow-lg shadow-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed">
                  {wizardStep < 3 ? 'Next Step' : 'Finalize & Provision'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL: EDIT BUDGET --- */}
      {modals.editBudget && selectedDept && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><DollarSign className="mr-2 text-emerald-400" /> Adjust Annual Budget</h3>
              <button onClick={() => toggleModal('editBudget', false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleUpdateBudget} className="p-6 space-y-6">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center">
                <p className="text-sm text-slate-500 mb-1">Current Allocated Budget</p>
                <p className="text-3xl font-bold text-emerald-400 font-mono">${selectedDept.budget.annual.toLocaleString()}</p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">New Budget Amount (USD)</label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                  <input type="number" defaultValue={selectedDept.budget.annual} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-12 pr-4 py-3 outline-none focus:border-emerald-500 font-mono text-lg" required />
                </div>
                <p className="text-xs text-slate-500 mt-2">Note: Decreasing budget below YTD spent amount requires Super Admin override.</p>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={() => toggleModal('editBudget', false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors font-bold shadow-lg shadow-emerald-500/20">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}