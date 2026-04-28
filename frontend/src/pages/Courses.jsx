import React, { useState, useMemo } from 'react';
import { 
  BookOpen, CheckCircle, Clock, Users, CheckCircle2, Search, Filter, 
  ChevronLeft, ChevronRight, AlertTriangle, Eye, Edit3, Trash2, 
  X, MessageSquare, Calendar, Sparkles, BookMarked, BarChart3, 
  Star, FileText, BrainCircuit, ArrowRight, ShieldCheck, PlayCircle
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, BarChart, Bar 
} from 'recharts';

// ==========================================
// EXTENSIVE MOCK DATA
// ==========================================

const departments = ['All Departments', 'Computer Science', 'Business', 'Physics', 'Design', 'Engineering'];

const mockPendingCourses = [
  { 
    id: 101, title: 'Advanced React Patterns', faculty: 'Sarah Jenkins', dept: 'Computer Science', level: 'L2', 
    submittedAt: '2026-03-30', credits: 4, duration: '8 Weeks',
    aiScore: 94, aiFeedback: 'High market relevance. Syllabus is well-structured with clear learning outcomes.',
    description: 'An in-depth look at concurrent rendering, custom hooks, and state machines in React 19.',
    modules: ['Context & Reducers', 'Render Phases', 'Suspense Boundary', 'Server Components']
  },
  { 
    id: 102, title: 'Quantum Mechanics 101', faculty: 'Dr. Alan Grant', dept: 'Physics', level: 'L1', 
    submittedAt: '2026-03-28', credits: 3, duration: '12 Weeks',
    aiScore: 72, aiFeedback: 'Warning: Reading materials are heavily dense. Suggest adding more interactive video modules.',
    description: 'Introduction to wave functions, uncertainty principles, and basic quantum states.',
    modules: ['Wave-Particle Duality', 'Schrödinger Equation', 'Quantum Tunnelling']
  },
  { 
    id: 103, title: 'Design Ethics & Accessibility', faculty: 'Elena Rostova', dept: 'Design', level: 'L1', 
    submittedAt: '2026-03-31', credits: 2, duration: '4 Weeks',
    aiScore: 88, aiFeedback: 'Excellent inclusion of WCAG guidelines. Good balance of theory and practical assignments.',
    description: 'Exploring the ethical responsibilities of UX designers in building accessible digital spaces.',
    modules: ['Color Contrast Ethics', 'Screen Reader Optimization', 'Inclusive Persona Mapping']
  }
];

const mockCohorts = [
  { id: 'C-2026-FA-1', name: 'Fall 2026 - CS Freshman' },
  { id: 'C-2026-FA-2', name: 'Fall 2026 - Business Exec' },
  { id: 'C-2026-SP-1', name: 'Spring 2026 - Accelerated' },
];

const mockTAs = ['Unassigned', 'Michael Chang', 'Priya Patel', 'David Osumi'];

// Generate 35 mock active courses for the data table
const mockActiveCourses = Array.from({ length: 35 }, (_, i) => {
  const depts = ['Computer Science', 'Business', 'Physics', 'Design', 'Engineering'];
  const titles = [
    'Introduction to Algorithms', 'Microeconomics', 'Thermodynamics', 'Typography Basics', 'Fluid Dynamics',
    'Machine Learning', 'Corporate Finance', 'Astrophysics', 'UI/UX Principles', 'Material Science',
    'Data Structures', 'Marketing 101', 'Optics', 'Color Theory', 'Statics'
  ];
  return {
    id: 200 + i,
    title: `${titles[i % titles.length]} ${Math.floor(i / titles.length) > 0 ? 'II' : ''}`,
    faculty: `Professor ${String.fromCharCode(65 + (i % 26))} ${i}`,
    dept: depts[i % depts.length],
    credits: Math.floor(Math.random() * 3) + 2, // 2 to 4
    activeCohorts: Math.floor(Math.random() * 5), // 0 to 4
    activeStudents: Math.floor(Math.random() * 400) + 20,
    rating: (Math.random() * 1.5 + 3.5).toFixed(1), // 3.5 to 5.0
    status: Math.random() > 0.1 ? 'Published' : 'Under Review',
    completionRate: Math.floor(Math.random() * 30) + 60, // 60 to 90
  };
});

const chartData = [
  { month: 'Jan', enrollment: 120, completion: 90 },
  { month: 'Feb', enrollment: 150, completion: 110 },
  { month: 'Mar', enrollment: 180, completion: 140 },
  { month: 'Apr', enrollment: 220, completion: 170 },
  { month: 'May', enrollment: 200, completion: 190 },
  { month: 'Jun', enrollment: 250, completion: 210 },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Courses() {
  // --- Global State ---
  const [activeTab, setActiveTab] = useState('Approvals'); // Approvals, Directory, Archived
  const [notification, setNotification] = useState('');
  
  // --- Data State ---
  const [pendingCourses, setPendingCourses] = useState(mockPendingCourses);
  const [activeCourses, setActiveCourses] = useState(mockActiveCourses);

  // --- Filtering & Sorting State (Directory) ---
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: 'activeStudents', direction: 'desc' });
  const itemsPerPage = 8;

  // --- Modal States ---
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [detailTab, setDetailTab] = useState('Overview'); // Modal Inner Tabs

  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [courseToReject, setCourseToReject] = useState(null);

  const [showCohortModal, setShowCohortModal] = useState(false);
  const [cohortForm, setCohortForm] = useState({
    cohortId: 'C-2026-FA-1', startDate: '', endDate: '', ta: 'Unassigned', capacity: 50
  });

  // --- Helpers ---
  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  // --- Action Handlers ---
  const handleApprove = (course) => {
    setPendingCourses(pendingCourses.filter(c => c.id !== course.id));
    const newActiveCourse = {
      id: course.id, title: course.title, faculty: course.faculty, dept: course.dept,
      credits: course.credits, activeCohorts: 0, activeStudents: 0, rating: '0.0',
      status: 'Published', completionRate: 0
    };
    setActiveCourses([newActiveCourse, ...activeCourses]);
    showToast(`Curriculum Approved: ${course.title} is now published.`);
  };

  const openRejectModal = (course) => {
    setCourseToReject(course);
    setRejectReason('');
    setShowRejectModal(true);
  };

  const submitRejection = (e) => {
    e.preventDefault();
    if (!rejectReason.trim()) return;
    setPendingCourses(pendingCourses.filter(c => c.id !== courseToReject.id));
    setShowRejectModal(false);
    showToast(`Feedback sent to ${courseToReject.faculty} for revisions.`);
  };

  const openCohortModal = (course) => {
    setSelectedCourse(course);
    setShowCohortModal(true);
  };

  const submitCohortAssignment = (e) => {
    e.preventDefault();
    // Simulate updating the active cohorts count
    setActiveCourses(activeCourses.map(c => 
      c.id === selectedCourse.id ? { ...c, activeCohorts: c.activeCohorts + 1 } : c
    ));
    setShowCohortModal(false);
    showToast(`Cohort successfully mapped to ${selectedCourse.title}. Notification sent to students.`);
  };

  const openCourseDetails = (course) => {
    setSelectedCourse(course);
    setDetailTab('Overview');
    setShowDetailModal(true);
  };

  // --- Processed Data (Directory) ---
  const processedCourses = useMemo(() => {
    let result = [...activeCourses];

    // Filter
    if (searchQuery) {
      const lowerQ = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.title.toLowerCase().includes(lowerQ) || c.faculty.toLowerCase().includes(lowerQ)
      );
    }
    if (deptFilter !== 'All Departments') {
      result = result.filter(c => c.dept === deptFilter);
    }

    // Sort
    result.sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [activeCourses, searchQuery, deptFilter, sortConfig]);

  const totalPages = Math.ceil(processedCourses.length / itemsPerPage);
  const currentTableData = processedCourses.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // ==========================================
  // RENDERERS
  // ==========================================

  const renderApprovalsTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-200 flex items-center">
            <ShieldCheck className="mr-2 text-orange-400" size={24} /> L2 Curriculum Review
          </h2>
          <p className="text-sm text-slate-400 mt-1">Review faculty submissions. AI analysis is provided to assist in syllabus quality checks.</p>
        </div>
        <div className="text-right">
          <span className="text-3xl font-bold text-orange-400">{pendingCourses.length}</span>
          <p className="text-xs text-slate-500 uppercase tracking-wide">Pending</p>
        </div>
      </div>

      {pendingCourses.length === 0 ? (
        <div className="p-12 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/50 flex flex-col items-center justify-center text-slate-500">
          <CheckCircle2 size={48} className="mb-4 text-emerald-500/50" />
          <h3 className="text-lg font-medium text-slate-300 mb-1">Queue is Empty</h3>
          <p>All curriculum submissions have been reviewed.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {pendingCourses.map(course => (
            <div key={course.id} className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden hover:border-slate-600 transition-colors shadow-lg shadow-black/20 flex flex-col">
              
              {/* Header */}
              <div className="p-5 border-b border-slate-800 bg-slate-800/30">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-slate-100">{course.title}</h3>
                  <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider bg-orange-500/20 text-orange-400 rounded border border-orange-500/30">
                    {course.level} Review
                  </span>
                </div>
                <div className="flex items-center text-sm text-slate-400 space-x-4">
                  <span className="flex items-center"><Users size={14} className="mr-1"/> {course.faculty}</span>
                  <span className="flex items-center"><BookMarked size={14} className="mr-1"/> {course.dept}</span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 space-y-5">
                <div>
                  <p className="text-sm text-slate-300 line-clamp-2 mb-3">{course.description}</p>
                  <div className="flex space-x-3 text-xs text-slate-500">
                    <span className="px-2 py-1 bg-slate-950 rounded border border-slate-800">Credits: {course.credits}</span>
                    <span className="px-2 py-1 bg-slate-950 rounded border border-slate-800">Duration: {course.duration}</span>
                  </div>
                </div>

                {/* AI Syllabus Analyzer */}
                <div className="p-4 bg-indigo-950/20 border border-indigo-500/20 rounded-lg relative overflow-hidden">
                  <div className="absolute -right-4 -top-4 opacity-10"><BrainCircuit size={100} /></div>
                  <h4 className="text-xs font-bold text-indigo-400 flex items-center mb-2 uppercase tracking-wider">
                    <Sparkles size={14} className="mr-1"/> AI Syllabus Analysis
                  </h4>
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="relative w-12 h-12 flex items-center justify-center">
                      <svg className="w-12 h-12 transform -rotate-90">
                        <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-800" />
                        <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" strokeDasharray={125.6} strokeDashoffset={125.6 - (125.6 * course.aiScore) / 100} className={course.aiScore > 80 ? 'text-emerald-500' : 'text-yellow-500'} />
                      </svg>
                      <span className="absolute text-xs font-bold text-slate-200">{course.aiScore}</span>
                    </div>
                    <p className="text-sm text-slate-300 flex-1 leading-snug">{course.aiFeedback}</p>
                  </div>
                </div>

                {/* Modules Preview */}
                <div>
                  <h4 className="text-xs font-bold text-slate-500 mb-2 uppercase">Proposed Modules</h4>
                  <ul className="space-y-1">
                    {course.modules.map((mod, idx) => (
                      <li key={idx} className="text-sm text-slate-300 flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-blue-500 before:rounded-full before:mr-2">
                        {mod}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-5 border-t border-slate-800 bg-slate-950 flex space-x-3">
                <button 
                  onClick={() => openRejectModal(course)}
                  className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors border border-slate-700 flex items-center justify-center"
                >
                  <MessageSquare size={16} className="mr-2"/> Request Changes
                </button>
                <button 
                  onClick={() => handleApprove(course)}
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-sm font-bold transition-colors flex items-center justify-center shadow-lg shadow-emerald-500/20"
                >
                  <CheckCircle2 size={18} className="mr-2"/> Approve & Publish
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderDirectoryTab = () => (
    <div className="space-y-6 animate-fade-in">
      {/* Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" value={searchQuery} onChange={(e) => {setSearchQuery(e.target.value); setCurrentPage(1);}}
            placeholder="Search by course title or instructor..." 
            className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm"
          />
        </div>
        <div className="flex items-center space-x-2 w-full md:w-auto">
          <Filter className="text-slate-500" size={18} />
          <select 
            value={deptFilter} onChange={(e) => {setDeptFilter(e.target.value); setCurrentPage(1);}}
            className="w-full md:w-48 bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500 text-sm"
          >
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
                <th className="px-6 py-4 font-medium">Course Title</th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-slate-200 select-none" onClick={() => handleSort('dept')}>
                  Department {sortConfig.key === 'dept' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium">Instructor</th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-slate-200 select-none" onClick={() => handleSort('activeStudents')}>
                  Active Learners {sortConfig.key === 'activeStudents' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium cursor-pointer hover:text-slate-200 select-none" onClick={() => handleSort('rating')}>
                  Rating {sortConfig.key === 'rating' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300">
              {currentTableData.length > 0 ? currentTableData.map(course => (
                <tr key={course.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-slate-200">{course.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{course.credits} Credits • {course.activeCohorts} Cohorts</div>
                  </td>
                  <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-950 border border-slate-800 rounded text-xs">{course.dept}</span></td>
                  <td className="px-6 py-4">{course.faculty}</td>
                  <td className="px-6 py-4 font-mono">{course.activeStudents.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-1 text-yellow-400 font-medium">
                      <span>{course.rating}</span><Star size={14} className="fill-yellow-400" />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button onClick={() => openCohortModal(course)} className="p-1.5 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded transition-colors tooltip" title="Assign Cohort">
                        <Users size={16} />
                      </button>
                      <button onClick={() => openCourseDetails(course)} className="p-1.5 bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200 rounded transition-colors tooltip" title="View Details">
                        <Eye size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="6" className="px-6 py-12 text-center text-slate-500">No courses found matching your criteria.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Footer */}
        <div className="p-4 border-t border-slate-800 flex justify-between items-center bg-slate-950/30">
          <p className="text-xs text-slate-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, processedCourses.length)} of {processedCourses.length} entries
          </p>
          <div className="flex space-x-1">
            <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1.5 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 disabled:opacity-50 transition-colors"><ChevronLeft size={16} /></button>
            <div className="flex items-center px-4 text-sm text-slate-300">Page {currentPage} of {totalPages || 1}</div>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0} className="p-1.5 rounded bg-slate-800 text-slate-400 hover:bg-slate-700 disabled:opacity-50 transition-colors"><ChevronRight size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );

  // ==========================================
  // MAIN RETURN
  // ==========================================

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 relative min-h-screen font-sans text-slate-200">
      
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-8 right-8 bg-emerald-500/90 text-white px-5 py-4 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in z-[100] border border-emerald-500/50">
          <CheckCircle2 size={20} />
          <span className="font-medium">{notification}</span>
        </div>
      )}

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-2 flex items-center">
          <BookOpen className="mr-3 text-blue-500" size={32} /> Course Management
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          Oversee curriculum development, manage Level 2 approvals, and map student cohorts to active learning paths.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-800 mb-6">
        {['Approvals', 'Directory'].map(tab => (
          <button 
            key={tab} onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === tab ? 'border-blue-500 text-blue-400 bg-blue-500/5' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            {tab}
            {tab === 'Approvals' && pendingCourses.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-orange-500/20 text-orange-400 rounded-full text-xs">{pendingCourses.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[500px]">
        {activeTab === 'Approvals' && renderApprovalsTab()}
        {activeTab === 'Directory' && renderDirectoryTab()}
      </div>

      {/* ========================================== */}
      {/* MODALS */}
      {/* ========================================== */}

      {/* Rejection Modal */}
      {showRejectModal && courseToReject && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold text-red-400 flex items-center"><AlertTriangle className="mr-2" /> Request Revisions</h3>
                <p className="text-sm text-slate-400 mt-1">Send feedback to {courseToReject.faculty}</p>
              </div>
              <button onClick={() => setShowRejectModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={submitRejection} className="p-6 space-y-4">
              <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 text-sm text-slate-300">
                Course: <strong className="text-slate-100">{courseToReject.title}</strong>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Revision Notes</label>
                <textarea 
                  rows="4" value={rejectReason} onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Explain what needs to be changed before L2 approval can be granted..."
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-red-500 resize-none text-sm" required
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-800">
                <button type="button" onClick={() => setShowRejectModal(false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-lg font-bold transition-colors shadow-lg shadow-red-500/20">Send Feedback</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cohort Assignment Modal */}
      {showCohortModal && selectedCourse && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-xl shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/20 rounded-t-2xl">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Users className="mr-2 text-blue-500" /> Assign Cohort</h3>
              <button onClick={() => setShowCohortModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            
            <form onSubmit={submitCohortAssignment} className="p-6 space-y-6">
              <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-lg flex items-center space-x-3">
                <BookOpen size={24} className="text-blue-400" />
                <div><p className="text-xs text-blue-300 uppercase tracking-wider font-bold">Target Course</p><p className="text-sm font-medium text-slate-100">{selectedCourse.title}</p></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-sm text-slate-300 mb-1">Select Student Cohort</label>
                  <select value={cohortForm.cohortId} onChange={(e) => setCohortForm({...cohortForm, cohortId: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 text-sm">
                    {mockCohorts.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Start Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16}/>
                    <input type="date" value={cohortForm.startDate} onChange={(e) => setCohortForm({...cohortForm, startDate: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:border-blue-500 text-sm" required/>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Target End Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16}/>
                    <input type="date" value={cohortForm.endDate} onChange={(e) => setCohortForm({...cohortForm, endDate: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-3 py-2.5 outline-none focus:border-blue-500 text-sm" required/>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Assign TA (Optional)</label>
                  <select value={cohortForm.ta} onChange={(e) => setCohortForm({...cohortForm, ta: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 text-sm">
                    {mockTAs.map(ta => <option key={ta} value={ta}>{ta}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1">Enrollment Cap</label>
                  <input type="number" value={cohortForm.capacity} onChange={(e) => setCohortForm({...cohortForm, capacity: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 text-sm" min="1" required/>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowCohortModal(false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-bold transition-colors shadow-lg shadow-blue-500/20">Finalize Assignment</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Course Detail Full Modal */}
      {showDetailModal && selectedCourse && (
        <div className="fixed inset-0 bg-slate-950/90 flex items-center justify-center z-[60] backdrop-blur-md p-4 overflow-y-auto py-10">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden my-auto">
            {/* Header */}
            <div className="p-8 border-b border-slate-800 bg-slate-900 sticky top-0 z-10 flex justify-between items-start">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded text-xs font-bold uppercase tracking-wider">{selectedCourse.status}</span>
                  <span className="px-2 py-1 bg-slate-800 text-slate-400 rounded text-xs font-bold border border-slate-700">{selectedCourse.dept}</span>
                </div>
                <h2 className="text-3xl font-bold text-slate-100">{selectedCourse.title}</h2>
                <p className="text-slate-400 mt-2 flex items-center"><Users size={16} className="mr-2"/> Instructor: {selectedCourse.faculty}</p>
              </div>
              <button onClick={() => setShowDetailModal(false)} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full transition-colors"><X size={24}/></button>
            </div>

            {/* Inner Tabs */}
            <div className="flex px-8 border-b border-slate-800 bg-slate-900/50">
              {['Overview', 'Syllabus & Modules', 'Performance Metrics'].map(tab => (
                <button 
                  key={tab} onClick={() => setDetailTab(tab)}
                  className={`px-6 py-4 text-sm font-medium transition-colors border-b-2 ${detailTab === tab ? 'border-blue-500 text-blue-400' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Inner Content */}
            <div className="p-8 min-h-[400px] bg-[#0A0F1C]">
              {detailTab === 'Overview' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h3 className="text-lg font-bold text-slate-200 mb-3">Course Description</h3>
                      <p className="text-slate-400 leading-relaxed">This course provides a comprehensive overview of core concepts within {selectedCourse.dept}. Designed by {selectedCourse.faculty}, it incorporates modern pedagogical frameworks to ensure high engagement and theoretical retention. Students will engage in weekly assessments, peer-reviewed projects, and a final capstone.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl"><p className="text-sm text-slate-500 mb-1">Academic Credits</p><p className="text-2xl font-bold text-slate-200">{selectedCourse.credits}</p></div>
                      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl"><p className="text-sm text-slate-500 mb-1">Active Students</p><p className="text-2xl font-bold text-slate-200">{selectedCourse.activeStudents.toLocaleString()}</p></div>
                      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl"><p className="text-sm text-slate-500 mb-1">Mapped Cohorts</p><p className="text-2xl font-bold text-slate-200">{selectedCourse.activeCohorts}</p></div>
                      <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl"><p className="text-sm text-slate-500 mb-1">Avg. Rating</p><p className="text-2xl font-bold text-yellow-400 flex items-center">{selectedCourse.rating} <Star size={18} className="ml-1 fill-yellow-400"/></p></div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-slate-200 mb-3">Quick Actions</h3>
                    <button onClick={() => {setShowDetailModal(false); openCohortModal(selectedCourse);}} className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors flex items-center justify-center"><Users size={18} className="mr-2"/> Assign New Cohort</button>
                    <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium transition-colors border border-slate-700 flex items-center justify-center"><Edit3 size={18} className="mr-2"/> Edit Metadata</button>
                    <button className="w-full py-3 bg-slate-800 hover:bg-red-500/20 text-red-400 hover:text-red-300 rounded-lg font-medium transition-colors border border-slate-700 hover:border-red-500/30 flex items-center justify-center"><Trash2 size={18} className="mr-2"/> Unpublish Course</button>
                  </div>
                </div>
              )}

              {detailTab === 'Syllabus & Modules' && (
                <div className="space-y-4 max-w-3xl">
                  <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center"><FileText className="mr-2 text-blue-400"/> Structured Curriculum</h3>
                  {[1,2,3,4].map(mod => (
                    <div key={mod} className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-start space-x-4">
                      <div className="w-10 h-10 bg-blue-500/10 text-blue-400 rounded-lg flex items-center justify-center font-bold text-lg shrink-0">{mod}</div>
                      <div className="flex-1">
                        <h4 className="text-slate-200 font-medium mb-1">Module {mod}: Core Fundamentals</h4>
                        <p className="text-sm text-slate-400">Introduction to the primary theories and mathematical proofs required for this section.</p>
                        <div className="flex space-x-4 mt-3 text-xs text-slate-500">
                          <span className="flex items-center"><PlayCircle size={14} className="mr-1"/> 4 Videos</span>
                          <span className="flex items-center"><FileText size={14} className="mr-1"/> 2 Readings</span>
                          <span className="flex items-center"><CheckCircle size={14} className="mr-1"/> 1 Quiz</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {detailTab === 'Performance Metrics' && (
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-slate-200 flex items-center"><BarChart3 className="mr-2 text-purple-400"/> Engagement & Completion</h3>
                    <select className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded px-3 py-1 outline-none"><option>Last 6 Months</option><option>This Year</option></select>
                  </div>
                  <div className="h-72 w-full bg-slate-900 border border-slate-800 p-4 rounded-xl">
                    <ResponsiveContainer>
                      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorEnroll" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/></linearGradient>
                          <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                        <XAxis dataKey="month" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                        <YAxis stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
                        <RechartsTooltip contentStyle={{backgroundColor:'#0f172a', borderColor:'#334155', color:'#f8fafc', borderRadius:'8px'}} />
                        <Area type="monotone" dataKey="enrollment" name="Active Enrollments" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorEnroll)" />
                        <Area type="monotone" dataKey="completion" name="Completions" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorComp)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex justify-between items-center">
                      <span className="text-slate-400">Overall Completion Rate</span>
                      <span className="text-xl font-bold text-emerald-400">{selectedCourse.completionRate}%</span>
                    </div>
                    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex justify-between items-center">
                      <span className="text-slate-400">Avg. Time to Complete</span>
                      <span className="text-xl font-bold text-blue-400">14 Days</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}