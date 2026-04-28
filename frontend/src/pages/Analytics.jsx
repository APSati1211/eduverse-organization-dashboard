import React, { useState, useMemo } from 'react';
import { 
  BarChart3, Activity, Users, Download, CheckCircle2, Filter, 
  Calendar, TrendingUp, BookOpen, Clock, AlertTriangle, 
  FileText, FileSpreadsheet, X, Search, ChevronLeft, ChevronRight, 
  Star, Video, PieChart as PieChartIcon
} from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, LineChart, Line, ScatterChart, Scatter, 
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
  ResponsiveContainer, ZAxis 
} from 'recharts';

// ==========================================
// EXTENSIVE MOCK DATA GENERATION
// ==========================================

const overviewTrendData = [
  { name: 'Week 1', activeUsers: 4000, newEnrollments: 240, avgWatchTime: 120 },
  { name: 'Week 2', activeUsers: 4200, newEnrollments: 310, avgWatchTime: 135 },
  { name: 'Week 3', activeUsers: 4100, newEnrollments: 190, avgWatchTime: 125 },
  { name: 'Week 4', activeUsers: 4800, newEnrollments: 450, avgWatchTime: 150 },
  { name: 'Week 5', activeUsers: 5100, newEnrollments: 320, avgWatchTime: 160 },
  { name: 'Week 6', activeUsers: 5050, newEnrollments: 280, avgWatchTime: 155 },
  { name: 'Week 7', activeUsers: 5400, newEnrollments: 390, avgWatchTime: 170 },
];

const deptComparisonData = [
  { name: 'Computer Sci', passing: 85, failing: 15, avgScore: 78 },
  { name: 'Business', passing: 92, failing: 8, avgScore: 84 },
  { name: 'Engineering', passing: 76, failing: 24, avgScore: 71 },
  { name: 'Arts & Design', passing: 95, failing: 5, avgScore: 88 },
  { name: 'Physics', passing: 68, failing: 32, avgScore: 65 },
  { name: 'Mathematics', passing: 72, failing: 28, avgScore: 69 },
];

const studentRiskData = [
  // High Risk (Low attendance, Low grades)
  { attendance: 45, grade: 52, size: 120, name: 'Cohort A' },
  { attendance: 50, grade: 48, size: 80, name: 'Cohort B' },
  // Medium Risk (High attendance, Low grades or vice versa)
  { attendance: 90, grade: 65, size: 200, name: 'Cohort C' },
  { attendance: 60, grade: 75, size: 150, name: 'Cohort D' },
  // Safe (High attendance, High grades)
  { attendance: 95, grade: 88, size: 350, name: 'Cohort E' },
  { attendance: 88, grade: 92, size: 280, name: 'Cohort F' },
  { attendance: 98, grade: 95, size: 400, name: 'Cohort G' },
];

const pieData = [
  { name: 'Completed', value: 4500, color: '#10b981' },
  { name: 'In Progress', value: 3200, color: '#3b82f6' },
  { name: 'Stalled', value: 1200, color: '#f59e0b' },
  { name: 'Dropped', value: 800, color: '#ef4444' },
];

const videoRetentionData = [
  { time: '0:00', retention: 100 },
  { time: '2:00', retention: 98 },
  { time: '4:00', retention: 95 },
  { time: '6:00', retention: 85 }, // Drop off 1
  { time: '8:00', retention: 82 },
  { time: '10:00', retention: 60 }, // Major drop off (Complex concept)
  { time: '12:00', retention: 58 },
  { time: '14:00', retention: 55 },
  { time: '16:00', retention: 40 }, // End of video drop off
];

// Generate 25 mock faculty members for the data table
const facultyList = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `Professor ${String.fromCharCode(65 + (i % 26))} ${i}`,
  department: ['Computer Sci', 'Business', 'Physics', 'Engineering', 'Arts & Design'][Math.floor(Math.random() * 5)],
  students: Math.floor(Math.random() * 500) + 50,
  courses: Math.floor(Math.random() * 5) + 1,
  masteryRate: Math.floor(Math.random() * 40) + 60, // 60 to 100
  rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 to 5.0
  status: Math.random() > 0.1 ? 'Active' : 'On Leave'
}));

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Analytics() {
  // --- State Management ---
  const [activeTab, setActiveTab] = useState('Overview');
  const [notification, setNotification] = useState('');
  
  // Export Modal State
  const [showExportModal, setShowExportModal] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportConfig, setExportConfig] = useState({
    format: 'pdf', scope: 'all', includeCharts: true
  });

  // Filter State
  const [filters, setFilters] = useState({
    dateRange: 'last30', department: 'All', level: 'All'
  });

  // Table Pagination & Sorting State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [sortConfig, setSortConfig] = useState({ key: 'masteryRate', direction: 'desc' });
  const [tableSearch, setTableSearch] = useState('');

  // --- Helper Functions ---
  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleExportSubmit = (e) => {
    e.preventDefault();
    setIsExporting(true);
    // Simulate API delay
    setTimeout(() => {
      setIsExporting(false);
      setShowExportModal(false);
      showToast(`${exportConfig.format.toUpperCase()} Report downloaded successfully!`);
    }, 2000);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // --- Processed Data ---
  const sortedAndFilteredFaculty = useMemo(() => {
    let sortableItems = [...facultyList];
    
    // Search filter
    if (tableSearch) {
      sortableItems = sortableItems.filter(item => 
        item.name.toLowerCase().includes(tableSearch.toLowerCase()) ||
        item.department.toLowerCase().includes(tableSearch.toLowerCase())
      );
    }
    
    // Department filter (from global filters)
    if (filters.department !== 'All') {
      sortableItems = sortableItems.filter(item => item.department === filters.department);
    }

    // Sorting
    sortableItems.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    return sortableItems;
  }, [facultyList, sortConfig, tableSearch, filters.department]);

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentFaculty = sortedAndFilteredFaculty.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedAndFilteredFaculty.length / itemsPerPage);

  // Custom Tooltip for Recharts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl">
          <p className="text-slate-200 font-bold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: <span className="font-bold">{entry.value}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // ==========================================
  // RENDER SECTIONS (TABS)
  // ==========================================

  const renderOverviewTab = () => (
    <div className="space-y-6 animate-fade-in">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-start mb-4">
            <div><p className="text-slate-400 text-sm">Total Active Learners</p><h3 className="text-2xl font-bold text-slate-100 mt-1">12,450</h3></div>
            <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg"><Users size={20} /></div>
          </div>
          <p className="text-xs text-emerald-400 flex items-center"><TrendingUp size={12} className="mr-1" /> +12.5% from last month</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-start mb-4">
            <div><p className="text-slate-400 text-sm">Avg. Course Mastery</p><h3 className="text-2xl font-bold text-slate-100 mt-1">82.4%</h3></div>
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg"><CheckCircle2 size={20} /></div>
          </div>
          <p className="text-xs text-emerald-400 flex items-center"><TrendingUp size={12} className="mr-1" /> +3.2% from last month</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-start mb-4">
            <div><p className="text-slate-400 text-sm">Avg. Watch Time</p><h3 className="text-2xl font-bold text-slate-100 mt-1">145m <span className="text-sm font-normal text-slate-500">/ week</span></h3></div>
            <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg"><Clock size={20} /></div>
          </div>
          <p className="text-xs text-slate-400 flex items-center">Maintained steady engagement</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-start mb-4">
            <div><p className="text-slate-400 text-sm">At-Risk Students</p><h3 className="text-2xl font-bold text-slate-100 mt-1">342</h3></div>
            <div className="p-2 bg-red-500/20 text-red-400 rounded-lg"><AlertTriangle size={20} /></div>
          </div>
          <p className="text-xs text-red-400 flex items-center"><TrendingUp size={12} className="mr-1" /> +15 flagged this week</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Platform Engagement Trend */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-200 mb-6 flex items-center"><Activity className="mr-2 text-blue-400" size={20} /> Platform Engagement Trend</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer>
              <AreaChart data={overviewTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }} />
                <Area type="monotone" dataKey="activeUsers" name="Active Learners" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
                <Area type="monotone" dataKey="newEnrollments" name="New Enrollments" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorNew)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Global Completion Status */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 lg:col-span-1">
          <h2 className="text-lg font-semibold text-slate-200 mb-6 flex items-center"><PieChartIcon className="mr-2 text-purple-400" size={20} /> Global Completion Status</h2>
          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(0,0,0,0)" />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {pieData.map((item, i) => (
              <div key={i} className="flex justify-between items-center text-sm">
                <span className="flex items-center text-slate-400"><div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>{item.name}</span>
                <span className="text-slate-200 font-bold">{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderStudentTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Matrix */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-lg font-semibold text-slate-200 flex items-center"><Activity className="mr-2 text-orange-400" size={20} /> Student Risk Matrix</h2>
            <button className="text-xs text-blue-400 hover:underline">View AI Recommendations</button>
          </div>
          <p className="text-sm text-slate-400 mb-4">Plotting cohort attendance against average mastery grades to identify at-risk populations.</p>
          <div className="h-80 w-full relative">
            {/* Quadrant Backgrounds (simulated with absolute positioning behind chart) */}
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 opacity-10 pointer-events-none">
              <div className="bg-red-500 border-r border-b border-red-500"></div>
              <div className="bg-yellow-500 border-b border-yellow-500"></div>
              <div className="bg-orange-500 border-r border-orange-500"></div>
              <div className="bg-emerald-500"></div>
            </div>
            <ResponsiveContainer>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" dataKey="attendance" name="Attendance %" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} domain={[0, 100]} />
                <YAxis type="number" dataKey="grade" name="Grade %" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} domain={[0, 100]} />
                <ZAxis type="number" dataKey="size" range={[50, 400]} name="Students" />
                <Tooltip cursor={{strokeDasharray: '3 3'}} content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl">
                        <p className="text-slate-200 font-bold mb-1">{data.name}</p>
                        <p className="text-sm text-blue-400">Attendance: {data.attendance}%</p>
                        <p className="text-sm text-emerald-400">Avg Grade: {data.grade}%</p>
                        <p className="text-sm text-slate-400">Students: {data.size}</p>
                      </div>
                    );
                  }
                  return null;
                }} />
                <Scatter name="Cohorts" data={studentRiskData} fill="#8b5cf6" opacity={0.8} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between text-xs text-slate-500 mt-2 px-8">
            <span>Critical Risk (Top Left)</span>
            <span>Safe Zone (Bottom Right)</span>
          </div>
        </div>

        {/* Department Comparison */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-slate-200 mb-6 flex items-center"><BarChart3 className="mr-2 text-blue-400" size={20} /> Department Pass Rates</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer>
              <BarChart data={deptComparisonData} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis dataKey="name" type="category" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} width={100} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: '#1e293b'}} />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#cbd5e1', paddingTop: '10px' }} />
                <Bar dataKey="passing" name="Passing (%)" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} barSize={20} />
                <Bar dataKey="failing" name="Failing (%)" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderFacultyTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col">
        {/* Table Header & Actions */}
        <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-lg font-semibold text-slate-200 flex items-center"><Users className="mr-2 text-purple-400" size={20} /> Faculty Performance Index</h2>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              type="text" 
              value={tableSearch}
              onChange={(e) => setTableSearch(e.target.value)}
              placeholder="Search faculty or dept..." 
              className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm"
            />
          </div>
        </div>

        {/* The Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-slate-200 select-none" onClick={() => handleSort('name')}>
                  Instructor {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-slate-200 select-none" onClick={() => handleSort('department')}>
                  Department {sortConfig.key === 'department' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-slate-200 select-none" onClick={() => handleSort('students')}>
                  Students {sortConfig.key === 'students' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-slate-200 select-none" onClick={() => handleSort('rating')}>
                  Avg Rating {sortConfig.key === 'rating' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-slate-200 select-none min-w-[200px]" onClick={() => handleSort('masteryRate')}>
                  Class Mastery Rate {sortConfig.key === 'masteryRate' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {currentFaculty.length > 0 ? currentFaculty.map((faculty) => (
                <tr key={faculty.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4 font-medium text-slate-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 border border-slate-700">
                        {faculty.name.split(' ').map(n=>n[0]).join('').substring(0,2)}
                      </div>
                      <span>{faculty.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-400">{faculty.department}</span></td>
                  <td className="px-6 py-4">{faculty.students}</td>
                  <td className="px-6 py-4 flex items-center space-x-1">
                    <span className={parseFloat(faculty.rating) >= 4.5 ? 'text-yellow-400 font-bold' : parseFloat(faculty.rating) < 3.5 ? 'text-red-400' : 'text-slate-300'}>{faculty.rating}</span>
                    <Star size={14} className={parseFloat(faculty.rating) >= 4.5 ? 'text-yellow-400 fill-yellow-400' : 'text-slate-600'} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <span className="w-10 text-right font-medium">{faculty.masteryRate}%</span>
                      <div className="w-full bg-slate-800 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${faculty.masteryRate >= 80 ? 'bg-emerald-500' : faculty.masteryRate >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                          style={{ width: `${faculty.masteryRate}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-blue-400 hover:text-blue-300 hover:underline text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">View Profile</button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">No faculty members found matching your search.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-slate-800 flex justify-between items-center bg-slate-950/30">
          <p className="text-xs text-slate-500">Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, sortedAndFilteredFaculty.length)} of {sortedAndFilteredFaculty.length} entries</p>
          <div className="flex space-x-1">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex items-center px-4 text-sm text-slate-300 font-medium">Page {currentPage} of {totalPages || 1}</div>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-1.5 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderEngagementTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-200 flex items-center"><Video className="mr-2 text-pink-400" size={20} /> Video Retention Heatmap</h2>
            <p className="text-sm text-slate-400 mt-1">Identifies exact moments where students drop off or rewind during specific course lectures.</p>
          </div>
          <select className="bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2 outline-none focus:border-blue-500 text-sm">
            <option>Course: CS-101 Intro to Programming</option>
            <option>Course: BUS-204 Microeconomics</option>
            <option>Course: PHY-301 Quantum Theory</option>
          </select>
        </div>

        {/* Video Retention Chart */}
        <div className="h-80 w-full mb-6">
          <ResponsiveContainer>
            <LineChart data={videoRetentionData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} name="Timestamp" />
              <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="stepAfter" dataKey="retention" name="Viewer Retention (%)" stroke="#ec4899" strokeWidth={3} dot={{ r: 4, fill: '#ec4899', strokeWidth: 2, stroke: '#0f172a' }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insight Box based on the data */}
        <div className="p-4 bg-pink-500/10 border border-pink-500/20 rounded-lg flex items-start space-x-3">
          <AlertTriangle className="text-pink-400 shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="text-sm font-bold text-pink-200 mb-1">AI Engagement Alert</h4>
            <p className="text-sm text-pink-200/80">Major drop-off detected at timestamp <strong className="text-pink-300">10:00</strong>. This correlates with the introduction of "Recursive Functions". Consider breaking this segment into smaller, interactive chunks or adding a pop-up quiz to verify understanding before moving on.</p>
            <button className="mt-3 px-4 py-1.5 bg-pink-600 hover:bg-pink-500 text-white text-xs font-bold rounded transition-colors shadow-lg shadow-pink-500/20">Edit Course Content</button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 relative min-h-screen font-sans text-slate-200">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-8 right-8 bg-emerald-500/90 text-white px-5 py-4 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in z-[100] border border-emerald-500/50">
          <CheckCircle2 size={20} />
          <span className="font-medium">{notification}</span>
        </div>
      )}

      {/* --- Page Header & Global Export --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 mb-2 flex items-center">
            <BarChart3 className="mr-3 text-blue-500" size={32} /> Organization Analytics
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl">
            Deep insights into organizational performance, student success rates, and faculty efficacy metrics.
          </p>
        </div>
        <button 
          onClick={() => setShowExportModal(true)}
          className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg flex items-center space-x-2 transition-colors shadow-lg shadow-emerald-500/20 font-medium"
        >
          <Download size={18} />
          <span>Export Analytics</span>
        </button>
      </div>

      {/* --- Global Filter Bar --- */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-center gap-4 z-10 relative shadow-sm mb-6">
        <div className="flex items-center text-slate-400 mr-2">
          <Filter size={18} className="mr-2"/> <span className="text-sm font-medium uppercase tracking-wider">Filters:</span>
        </div>
        
        <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <select 
              value={filters.dateRange} onChange={e => setFilters({...filters, dateRange: e.target.value})}
              className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm appearance-none"
            >
              <option value="last7">Last 7 Days</option>
              <option value="last30">Last 30 Days</option>
              <option value="thisQuarter">This Quarter</option>
              <option value="thisYear">Academic Year</option>
            </select>
          </div>
          <div className="relative">
            <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <select 
              value={filters.department} onChange={e => { setFilters({...filters, department: e.target.value}); setCurrentPage(1); }}
              className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm appearance-none"
            >
              <option value="All">All Departments</option>
              <option value="Computer Sci">Computer Science</option>
              <option value="Business">Business</option>
              <option value="Engineering">Engineering</option>
              <option value="Physics">Physics</option>
            </select>
          </div>
          <div className="relative">
            <Activity className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <select 
              value={filters.level} onChange={e => setFilters({...filters, level: e.target.value})}
              className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm appearance-none"
            >
              <option value="All">All Course Levels</option>
              <option value="Undergrad">Undergraduate (L1/L2)</option>
              <option value="Postgrad">Postgraduate (L3/L4)</option>
            </select>
          </div>
        </div>
      </div>

      {/* --- Main Dashboard Tabs --- */}
      <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-800 mb-6">
        {['Overview', 'Student Success', 'Faculty Analytics', 'Content Engagement'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === tab ? 'border-blue-500 text-blue-400 bg-blue-500/5' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* --- Render Active View --- */}
      <div className="min-h-[500px]">
        {activeTab === 'Overview' && renderOverviewTab()}
        {activeTab === 'Student Success' && renderStudentTab()}
        {activeTab === 'Faculty Analytics' && renderFacultyTab()}
        {activeTab === 'Content Engagement' && renderEngagementTab()}
      </div>

      {/* ========================================== */}
      {/* EXPORT MODAL */}
      {/* ========================================== */}
      {showExportModal && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/20">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Download className="mr-2 text-emerald-400" /> Export Analytics</h3>
              <button onClick={() => setShowExportModal(false)} disabled={isExporting} className="text-slate-400 hover:text-white transition-colors disabled:opacity-50"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleExportSubmit} className="p-6 space-y-6">
              {/* Scope Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Report Scope</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-3 p-3 border border-slate-700 rounded-lg cursor-pointer hover:bg-slate-800/50 transition-colors bg-slate-950/50">
                    <input type="radio" name="scope" checked={exportConfig.scope === 'all'} onChange={() => setExportConfig({...exportConfig, scope: 'all'})} className="text-emerald-500 focus:ring-emerald-500 bg-slate-800 border-slate-600" />
                    <span className="text-sm text-slate-200">Full Organization Report (All Tabs)</span>
                  </label>
                  <label className="flex items-center space-x-3 p-3 border border-slate-700 rounded-lg cursor-pointer hover:bg-slate-800/50 transition-colors bg-slate-950/50">
                    <input type="radio" name="scope" checked={exportConfig.scope === 'current'} onChange={() => setExportConfig({...exportConfig, scope: 'current'})} className="text-emerald-500 focus:ring-emerald-500 bg-slate-800 border-slate-600" />
                    <span className="text-sm text-slate-200">Current View Only ({activeTab})</span>
                  </label>
                </div>
              </div>

              {/* Format Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-3">Format Output</label>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer transition-colors ${exportConfig.format === 'pdf' ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-700 bg-slate-950 hover:border-slate-500'}`}>
                    <input type="radio" name="format" className="sr-only" checked={exportConfig.format === 'pdf'} onChange={() => setExportConfig({...exportConfig, format: 'pdf'})} />
                    <FileText size={24} className={exportConfig.format === 'pdf' ? 'text-emerald-400 mb-2' : 'text-slate-500 mb-2'} />
                    <span className={`text-sm font-medium ${exportConfig.format === 'pdf' ? 'text-emerald-200' : 'text-slate-400'}`}>PDF Document</span>
                  </label>
                  <label className={`flex flex-col items-center justify-center p-4 border rounded-lg cursor-pointer transition-colors ${exportConfig.format === 'csv' ? 'border-blue-500 bg-blue-500/10' : 'border-slate-700 bg-slate-950 hover:border-slate-500'}`}>
                    <input type="radio" name="format" className="sr-only" checked={exportConfig.format === 'csv'} onChange={() => setExportConfig({...exportConfig, format: 'csv'})} />
                    <FileSpreadsheet size={24} className={exportConfig.format === 'csv' ? 'text-blue-400 mb-2' : 'text-slate-500 mb-2'} />
                    <span className={`text-sm font-medium ${exportConfig.format === 'csv' ? 'text-blue-200' : 'text-slate-400'}`}>Raw CSV Data</span>
                  </label>
                </div>
              </div>

              {/* Options */}
              {exportConfig.format === 'pdf' && (
                <div className="flex items-center space-x-3 pt-2">
                  <input type="checkbox" id="includeCharts" checked={exportConfig.includeCharts} onChange={(e) => setExportConfig({...exportConfig, includeCharts: e.target.checked})} className="rounded text-emerald-500 focus:ring-emerald-500 bg-slate-800 border-slate-600 w-4 h-4 cursor-pointer" />
                  <label htmlFor="includeCharts" className="text-sm text-slate-300 cursor-pointer">Include visual charts and graphs</label>
                </div>
              )}

              {/* Footer Actions */}
              <div className="pt-6 border-t border-slate-800 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowExportModal(false)} disabled={isExporting} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium disabled:opacity-50">Cancel</button>
                <button type="submit" disabled={isExporting} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors font-bold flex items-center shadow-lg shadow-emerald-500/20 disabled:bg-slate-700 disabled:text-slate-400 disabled:shadow-none min-w-[140px] justify-center">
                  {isExporting ? (
                    <><Download size={18} className="mr-2 animate-bounce" /> Processing...</>
                  ) : (
                    <><Download size={18} className="mr-2" /> Generate Report</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}