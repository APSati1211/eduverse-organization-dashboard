import React, { useState, useRef, useEffect } from 'react';
import { 
  User, Shield, Key, History, CheckCircle2, Loader2, X, 
  Building2, CreditCard, FileText, Upload, Download, ExternalLink, 
  Camera, Globe, Award, Users, Briefcase, Code, Bell, Mail,
  MapPin, Activity, Calendar, Lock, ShieldAlert, ShieldCheck, Cpu, Database,
  TrendingUp, Settings, Trash2, Plus, Zap, HardDrive, RefreshCw,
  Search, Filter, ChevronLeft, ChevronRight, Link as LinkIcon, Smartphone
} from 'lucide-react';

// ==========================================
// MASSIVE MOCK DATA STORES
// ==========================================

const MOCK_API_KEYS = [
  { id: 1, name: 'Production LMS Integration', prefix: 'pk_live_8f92...', scopes: ['Read', 'Write'], created: 'Jan 10, 2026', lastUsed: '2 mins ago', status: 'Active' },
  { id: 2, name: 'Development Sandbox', prefix: 'pk_test_4a1b...', scopes: ['Read'], created: 'Feb 14, 2026', lastUsed: '3 days ago', status: 'Active' },
  { id: 3, name: 'Legacy HR System', prefix: 'pk_live_9c3d...', scopes: ['Read', 'Admin'], created: 'Nov 05, 2025', lastUsed: '1 year ago', status: 'Revoked' },
];

const MOCK_WEBHOOKS = [
  { id: 1, endpoint: 'https://api.globaluniversity.edu/eduverse/webhook', events: ['user.created', 'course.completed'], status: 'Healthy', lastDelivery: '200 OK (5 mins ago)' },
  { id: 2, endpoint: 'https://hr.globaluniversity.edu/sync', events: ['faculty.updated'], status: 'Failing', lastDelivery: '503 Error (2 hours ago)' },
];

// FIXED: '2FA' keys are now properly quoted to prevent JavaScript parsing errors.
const MOCK_TEAM = [
  { id: 1, name: 'Dr. Sarah Jenkins', email: 's.jenkins@university.edu', role: 'Super Admin', status: 'Active', lastLogin: 'Today, 08:30 AM', '2FA': true },
  { id: 2, name: 'Michael Chen', email: 'm.chen@university.edu', role: 'Billing Admin', status: 'Active', lastLogin: 'Yesterday, 04:15 PM', '2FA': true },
  { id: 3, name: 'Prof. Alan Grant', email: 'a.grant@university.edu', role: 'Dept Head', status: 'Pending', lastLogin: 'Never', '2FA': false },
  { id: 4, name: 'Emily Davis', email: 'e.davis@university.edu', role: 'IT Support', status: 'Active', lastLogin: 'Today, 09:12 AM', '2FA': true },
  { id: 5, name: 'Robert Taylor', email: 'r.taylor@university.edu', role: 'Compliance', status: 'Locked', lastLogin: 'Jan 12, 2026', '2FA': false },
];

const MOCK_INVOICES = [
  { id: 'INV-2026-004', date: 'Apr 01, 2026', amount: '$4,999.00', status: 'Paid', method: 'VISA ••••4242' },
  { id: 'INV-2026-003', date: 'Mar 01, 2026', amount: '$4,999.00', status: 'Paid', method: 'VISA ••••4242' },
  { id: 'INV-2026-002', date: 'Feb 01, 2026', amount: '$4,999.00', status: 'Paid', method: 'VISA ••••4242' },
  { id: 'INV-2026-001', date: 'Jan 01, 2026', amount: '$4,999.00', status: 'Paid', method: 'VISA ••••4242' },
  { id: 'INV-2025-012', date: 'Dec 01, 2025', amount: '$4,999.00', status: 'Paid', method: 'VISA ••••4242' },
];

const MOCK_SECURITY_LOGS = [
  { id: 101, event: 'Successful Login', user: 'Admin User', ip: '192.168.1.45', location: 'San Francisco, US', time: 'Today, 10:42 AM', risk: 'Low', browser: 'Chrome 122 on macOS' },
  { id: 102, event: 'API Key Generated', user: 'Admin User', ip: '192.168.1.45', location: 'San Francisco, US', time: 'Today, 09:15 AM', risk: 'Medium', browser: 'Chrome 122 on macOS' },
  { id: 103, event: 'Failed Login Attempt', user: 'Unknown', ip: '45.22.19.100', location: 'Moscow, RU', time: 'Yesterday, 11:30 PM', risk: 'High', browser: 'Firefox 119 on Windows' },
  { id: 104, event: 'Password Changed', user: 'Michael Chen', ip: '10.0.0.12', location: 'New York, US', time: 'Apr 10, 2026', risk: 'Medium', browser: 'Safari 17 on iOS' },
  { id: 105, event: 'Bulk User Import', user: 'Admin User', ip: '192.168.1.45', location: 'San Francisco, US', time: 'Apr 08, 2026', risk: 'Low', browser: 'Chrome 122 on macOS' },
  { id: 106, event: 'Data Export Downloaded', user: 'Admin User', ip: '192.168.1.45', location: 'San Francisco, US', time: 'Apr 05, 2026', risk: 'Medium', browser: 'Chrome 122 on macOS' },
  { id: 107, event: 'Webhook Endpoint Added', user: 'Emily Davis', ip: '10.0.0.88', location: 'Seattle, US', time: 'Mar 28, 2026', risk: 'Low', browser: 'Edge 120 on Windows' },
];

const MOCK_DOCUMENTS = [
  { id: 1, name: 'Institution_License_2026.pdf', type: 'Certification', date: 'Oct 12, 2025', size: '2.4 MB', status: 'Verified' },
  { id: 2, name: 'Tax_Exemption_Form_W9.pdf', type: 'Financial', date: 'Sep 05, 2025', size: '1.1 MB', status: 'Verified' },
  { id: 3, name: 'EduVerse_SLA_Agreement.pdf', type: 'Legal', date: 'Sep 01, 2025', size: '3.8 MB', status: 'Signed' },
  { id: 4, name: 'Data_Processing_Addendum.pdf', type: 'Compliance', date: 'Aug 15, 2025', size: '1.9 MB', status: 'Signed' },
  { id: 5, name: 'NAAC_Accreditation_Certificate.pdf', type: 'Academic', date: 'Jul 20, 2025', size: '4.2 MB', status: 'Verified' },
];

const MOCK_BRANCHES = [
  { id: 1, name: 'Main Campus', location: 'San Francisco, CA', head: 'Dr. Sarah Jenkins', status: 'Active' },
  { id: 2, name: 'East Coast Satellite', location: 'New York, NY', head: 'Prof. Alan Grant', status: 'Active' },
  { id: 3, name: 'European Hub', location: 'London, UK', head: 'Dr. Ian Malcolm', status: 'Setup Pending' },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Profile({ user }) {
  // --- CORE STATE ---
  const [notification, setNotification] = useState('');
  const [activeTab, setActiveTab] = useState('organization'); // organization, team, billing, security, notifications
  const fileInputRef = useRef(null);
  
  // --- LOADERS ---
  const [loaders, setLoaders] = useState({ 
    editOrg: false, pass: false, apiKey: false, invite: false, 
    webhook: false, export: false, branch: false 
  });

  // --- MODALS ---
  const [modals, setModals] = useState({
    editOrg: false, pass: false, inviteTeam: false, 
    addWebhook: false, changePlan: false, addBranch: false
  });

  // --- FORM STATES ---
  const [orgData, setOrgData] = useState({
    orgType: 'Educational Institution',
    orgName: user?.department_name || 'Global University Network',
    website: 'https://globaluniversity.edu',
    domainName: '@globaluniversity.edu',
    description: 'A leading global institution dedicated to excellence in education, research, and student success. We partner with EduVerse to deliver next-generation AI-driven learning experiences to our international student body.',
    expertise: 'Higher Education, STEM, Business Administration',
    experience: '25+ Years',
    portfolio: 'https://portfolio.globaluniversity.edu',
    gstin: '22AAAAA0000A1Z5',
    registrationNumber: 'EDU-884920-X',
    yearEstablished: '1998',
    numEmployees: '500-1000',
    naacRating: 'A++',
    numStudents: '15,000+',
    contactEmail: user?.email || 'admin@globaluniversity.edu',
    phone: '+1 (555) 019-2834',
    address: '1200 Innovation Drive, Tech District, CA 94016',
    country: 'United States',
    timezone: 'America/Los_Angeles (PST)',
    logo: null 
  });

  const [team, setTeam] = useState(MOCK_TEAM);
  const [apiKeys, setApiKeys] = useState(MOCK_API_KEYS);
  const [webhooks, setWebhooks] = useState(MOCK_WEBHOOKS);
  const [branches, setBranches] = useState(MOCK_BRANCHES);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Dept Head');
  
  // Pagination State for Security Logs
  const [logPage, setLogPage] = useState(1);
  const logsPerPage = 5;

  const [notifications, setNotifications] = useState({
    security: true, billing: true, product: false, weeklyReport: true, compliance: true
  });

  const [complianceConfig, setComplianceConfig] = useState({
    ferpa: true, gdpr: true, hipaa: false, dataRetentionDays: 365, strictPasswordPolicy: true
  });

  // --- HELPER FUNCTIONS ---
  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const toggleModal = (modalName, state) => {
    setModals(prev => ({ ...prev, [modalName]: state }));
  };

  // --- ACTION HANDLERS ---
  const handleOrgUpdate = (e) => {
    e.preventDefault();
    setLoaders(prev => ({ ...prev, editOrg: true }));
    setTimeout(() => {
      setLoaders(prev => ({ ...prev, editOrg: false }));
      toggleModal('editOrg', false);
      showToast('Organization master data successfully synchronized.');
    }, 1500);
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    setLoaders(prev => ({ ...prev, pass: true }));
    setTimeout(() => {
      setLoaders(prev => ({ ...prev, pass: false }));
      toggleModal('pass', false);
      showToast('Master security credentials updated. All sessions active.');
    }, 1500);
  };

  const handleTeamInvite = (e) => {
    e.preventDefault();
    setLoaders(prev => ({ ...prev, invite: true }));
    setTimeout(() => {
      // FIXED: Added quotes around '2FA'
      setTeam([...team, { id: Date.now(), name: 'Pending User', email: inviteEmail, role: inviteRole, status: 'Pending', lastLogin: 'Never', '2FA': false }]);
      setLoaders(prev => ({ ...prev, invite: false }));
      setInviteEmail('');
      toggleModal('inviteTeam', false);
      showToast(`Invitation sent to ${inviteEmail}`);
    }, 1200);
  };

  const generateApiKey = () => {
    setLoaders(prev => ({ ...prev, apiKey: true }));
    setTimeout(() => {
      setApiKeys([{ id: Date.now(), name: 'New Integration Key', prefix: 'pk_live_' + Math.random().toString(36).substring(2,8), scopes: ['Read', 'Write'], created: 'Just now', lastUsed: 'Never', status: 'Active' }, ...apiKeys]);
      setLoaders(prev => ({ ...prev, apiKey: false }));
      showToast('New API Key generated successfully. Please copy it now.');
    }, 1000);
  };

  const addWebhook = (e) => {
    e.preventDefault();
    setLoaders(prev => ({ ...prev, webhook: true }));
    setTimeout(() => {
      setWebhooks([{ id: Date.now(), endpoint: 'https://new-endpoint.edu/webhook', events: ['all'], status: 'Healthy', lastDelivery: 'Pending' }, ...webhooks]);
      setLoaders(prev => ({ ...prev, webhook: false }));
      toggleModal('addWebhook', false);
      showToast('Webhook endpoint registered and verified.');
    }, 1200);
  };

  const addBranch = (e) => {
    e.preventDefault();
    setLoaders(prev => ({ ...prev, branch: true }));
    setTimeout(() => {
      setBranches([...branches, { id: Date.now(), name: 'New Satellite Campus', location: 'Unknown', head: 'Unassigned', status: 'Setup Pending' }]);
      setLoaders(prev => ({ ...prev, branch: false }));
      toggleModal('addBranch', false);
      showToast('New branch office created in registry.');
    }, 1000);
  };

  const handleDataExport = () => {
    setLoaders(prev => ({ ...prev, export: true }));
    showToast('Compiling organization data. This may take a moment...');
    setTimeout(() => {
      setLoaders(prev => ({ ...prev, export: false }));
      showToast('Data export complete. File downloaded to your machine.');
    }, 3000);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setOrgData(prev => ({ ...prev, logo: reader.result }));
        showToast('Organization logo updated globally.');
      };
      reader.readAsDataURL(file);
    }
  };

  // --- RENDERERS ---

  const renderOrganizationTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-200 flex items-center">
              <Building2 size={20} className="mr-2 text-blue-400" /> Organization Master Profile
            </h3>
            <p className="text-sm text-slate-400 mt-1">These details are publicly visible on your institution's digital certificates and verification pages.</p>
          </div>
          <button onClick={() => toggleModal('editOrg', true)} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-500/20 whitespace-nowrap">
            Edit Information
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Identity & Web */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center bg-slate-950 p-2 rounded border border-slate-800"><Globe size={16} className="mr-2 text-indigo-400"/> Identity & Web</h4>
            <div className="space-y-3">
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Organization Type</p><p className="text-slate-200 text-sm font-medium">{orgData.orgType}</p></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Website</p><a href={orgData.website} className="text-blue-400 hover:underline text-sm font-medium">{orgData.website}</a></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Domain Name Configuration</p><p className="text-slate-200 text-sm font-medium bg-slate-950 px-2 py-1 rounded inline-block border border-slate-800">{orgData.domainName}</p></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Description / Mission Statement</p><p className="text-slate-300 text-sm leading-relaxed bg-slate-950/50 p-3 rounded-lg border border-slate-800/50">{orgData.description}</p></div>
            </div>
          </div>

          {/* Compliance & Scale */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center bg-slate-950 p-2 rounded border border-slate-800"><Shield size={16} className="mr-2 text-emerald-400"/> Legal & Scale</h4>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Reg. Number</p><p className="text-slate-200 text-sm font-mono bg-slate-950 px-2 py-1 rounded border border-slate-800">{orgData.registrationNumber}</p></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Tax ID / GSTIN</p><p className="text-slate-200 text-sm font-mono bg-slate-950 px-2 py-1 rounded border border-slate-800">{orgData.gstin}</p></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Established</p><p className="text-slate-200 text-sm font-medium">{orgData.yearEstablished}</p></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Total Employees</p><p className="text-slate-200 text-sm font-medium">{orgData.numEmployees}</p></div>
            </div>
            <div className="pt-2 border-t border-slate-800/50">
              <p className="text-slate-500 text-[11px] uppercase tracking-wider mb-1">Global Headquarters</p>
              <div className="flex items-start space-x-2 bg-slate-950 p-3 rounded-lg border border-slate-800">
                <MapPin size={16} className="text-red-400 mt-0.5 shrink-0" />
                <div>
                  <p className="text-slate-200 text-sm leading-tight">{orgData.address}</p>
                  <p className="text-slate-400 text-xs mt-1">{orgData.country} • Timezone: {orgData.timezone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic & Professional */}
          <div className="space-y-5">
            <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center bg-slate-950 p-2 rounded border border-slate-800"><Award size={16} className="mr-2 text-amber-400"/> Academics & Portfolio</h4>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Quality Rating</p><div className="inline-flex items-center px-2 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded font-bold text-sm"><Award size={14} className="mr-1"/>{orgData.naacRating}</div></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Active Students</p><div className="inline-flex items-center px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded font-bold text-sm"><Users size={14} className="mr-1"/>{orgData.numStudents}</div></div>
            </div>
            <div className="space-y-3">
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Core Expertise / Disciplines</p><p className="text-slate-200 text-sm font-medium">{orgData.expertise}</p></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Industry Experience</p><p className="text-slate-200 text-sm font-medium">{orgData.experience}</p></div>
              <div><p className="text-slate-500 text-[11px] uppercase tracking-wider mb-0.5">Public Portfolio / Documentation</p><a href={orgData.portfolio} className="text-blue-400 hover:underline text-sm font-medium truncate block">{orgData.portfolio}</a></div>
            </div>
          </div>
        </div>
      </div>

      {/* Branch Management Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
        <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-200 flex items-center"><MapPin size={20} className="mr-2 text-red-400" /> Branch & Campus Management</h3>
            <p className="text-sm text-slate-400 mt-1">Manage satellite campuses and organizational branches.</p>
          </div>
          <button onClick={() => toggleModal('addBranch', true)} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-medium transition-colors flex items-center">
            <Plus size={16} className="mr-1" /> Add Branch
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {branches.map(branch => (
            <div key={branch.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors relative overflow-hidden">
              {branch.status === 'Active' && <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/10 rounded-bl-full -z-0"></div>}
              <div className="flex justify-between items-start mb-2 relative z-10">
                <h4 className="text-slate-200 font-bold text-base">{branch.name}</h4>
                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${branch.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                  {branch.status}
                </span>
              </div>
              <div className="space-y-1 mt-3 relative z-10">
                <p className="text-xs text-slate-400 flex items-center"><MapPin size={12} className="mr-1.5 text-slate-500"/> {branch.location}</p>
                <p className="text-xs text-slate-400 flex items-center"><User size={12} className="mr-1.5 text-slate-500"/> {branch.head}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderTeamTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg flex flex-col">
        <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-200 flex items-center"><Users size={20} className="mr-2 text-indigo-400" /> Team & Access Control</h3>
            <p className="text-sm text-slate-400 mt-1">Manage sub-administrators, billing contacts, and department heads.</p>
          </div>
          <div className="flex space-x-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input type="text" placeholder="Search team..." className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm" />
            </div>
            <button onClick={() => toggleModal('inviteTeam', true)} className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-500/20 flex items-center whitespace-nowrap">
              <User size={16} className="mr-2" /> Invite User
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
                <th className="px-6 py-4 font-medium">User Details</th>
                <th className="px-6 py-4 font-medium">Role</th>
                <th className="px-6 py-4 font-medium">Security</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">Last Login</th>
                <th className="px-6 py-4 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300 bg-slate-900/30">
              {team.map((member) => (
                <tr key={member.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                        {member.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-slate-200">{member.name}</p>
                        <p className="text-xs text-slate-500">{member.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-800 rounded text-xs text-slate-300 font-medium border border-slate-700">{member.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    {member['2FA'] ? 
                      <span className="flex items-center text-emerald-400 text-xs"><ShieldCheck size={14} className="mr-1"/> 2FA Enabled</span> : 
                      <span className="flex items-center text-amber-400 text-xs"><ShieldAlert size={14} className="mr-1"/> Unsecured</span>
                    }
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-xs hidden md:table-cell">{member.lastLogin}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                      member.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                      member.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                      'bg-red-500/10 text-red-400 border border-red-500/20'
                    }`}>
                      {member.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-800 flex justify-center bg-slate-950/30">
          <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">View Inactive Users</button>
        </div>
      </div>
    </div>
  );

  const renderDocsAndBilling = () => (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5"><Database size={80} className="text-blue-500" /></div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center"><HardDrive size={14} className="mr-1.5 text-blue-400"/> Storage Quota</p>
          <h3 className="text-2xl font-bold text-slate-100 mb-2">450 <span className="text-sm text-slate-500 font-normal">/ 1000 GB</span></h3>
          <div className="w-full bg-slate-950 rounded-full h-2 mt-2">
            <div className="bg-blue-500 h-2 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]" style={{ width: '45%' }}></div>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5"><Cpu size={80} className="text-purple-500" /></div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center"><Zap size={14} className="mr-1.5 text-purple-400"/> Compute Credits</p>
          <h3 className="text-2xl font-bold text-slate-100 mb-2">8,240 <span className="text-sm text-slate-500 font-normal">/ 10k hrs</span></h3>
          <div className="w-full bg-slate-950 rounded-full h-2 mt-2">
            <div className="bg-purple-500 h-2 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]" style={{ width: '82%' }}></div>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5"><Users size={80} className="text-emerald-500" /></div>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center"><User size={14} className="mr-1.5 text-emerald-400"/> Student Licenses</p>
          <h3 className="text-2xl font-bold text-slate-100 mb-2">15,200 <span className="text-sm text-slate-500 font-normal">/ ∞</span></h3>
          <div className="w-full bg-slate-950 rounded-full h-2 mt-2">
            <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Subscription Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg xl:col-span-1 flex flex-col">
          <h3 className="text-lg font-semibold text-slate-200 mb-6 flex items-center border-b border-slate-800 pb-4">
            <CreditCard size={20} className="mr-2 text-emerald-400" /> Active Subscription
          </h3>
          <div className="flex-1 flex flex-col">
            <div className="p-6 bg-gradient-to-br from-slate-950 to-slate-900 border border-emerald-500/20 rounded-xl relative overflow-hidden shadow-lg mb-4 flex-1">
              <div className="absolute -top-4 -right-4 p-4 opacity-10"><Shield size={100} className="text-emerald-500" /></div>
              <p className="text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">Current Tier</p>
              <h4 className="text-3xl font-bold text-white mb-2">Enterprise Plan</h4>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">Full access to AI predictive models, Web3 credentials, unlimited student licenses, and priority support.</p>
              <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950/50 p-2 rounded border border-slate-800">
                <span className="flex items-center"><Calendar size={14} className="mr-1"/> Renews Jan 1, 2027</span>
                <span className="font-mono">$4,999 / yr</span>
              </div>
            </div>
            <button onClick={() => toggleModal('changePlan', true)} className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-medium transition-colors">
              Change Plan
            </button>
          </div>
        </div>

        {/* Invoice History */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg xl:col-span-2">
          <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
            <h3 className="text-lg font-semibold text-slate-200 flex items-center"><History size={20} className="mr-2 text-blue-400" /> Billing History</h3>
            <div className="flex items-center space-x-2 text-sm text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800">
              <CreditCard size={14} /> <span>VISA •••• 4242</span>
              <button className="text-blue-400 hover:underline ml-2 text-xs font-bold">Edit</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-slate-500 border-b border-slate-800">
                  <th className="pb-3 font-medium">Invoice ID</th>
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Amount</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {MOCK_INVOICES.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="py-3 font-mono text-xs">{inv.id}</td>
                    <td className="py-3">{inv.date}</td>
                    <td className="py-3 font-bold">{inv.amount}</td>
                    <td className="py-3"><span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20">{inv.status}</span></td>
                    <td className="py-3 text-right">
                      <button className="text-slate-500 hover:text-blue-400 transition-colors flex items-center justify-end w-full">
                        <Download size={14} className="mr-1"/> <span className="text-xs">PDF</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Document Repository */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-200 flex items-center"><FileText size={20} className="mr-2 text-amber-400" /> Registration & Compliance Documents</h3>
            <p className="text-sm text-slate-400 mt-1">Official documents verified during partner onboarding.</p>
          </div>
          <button className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg flex items-center text-sm font-medium transition-colors whitespace-nowrap">
            <Upload size={16} className="mr-2" /> Upload Document
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {MOCK_DOCUMENTS.map((doc) => (
            <div key={doc.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl hover:border-slate-700 transition-all group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <div className={`p-2 rounded-lg ${doc.type==='Legal'?'bg-red-500/10 text-red-400':doc.type==='Financial'?'bg-emerald-500/10 text-emerald-400':'bg-blue-500/10 text-blue-400'}`}>
                    <FileText size={20} />
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider border ${doc.status === 'Verified' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                    {doc.status}
                  </span>
                </div>
                <h4 className="text-slate-200 font-medium text-sm mb-1 truncate tooltip" title={doc.name}>{doc.name}</h4>
                <div className="flex items-center space-x-2 text-xs text-slate-500 mb-4 font-mono">
                  <span>{doc.type}</span><span>•</span><span>{doc.size}</span>
                </div>
              </div>
              <div className="flex space-x-2 pt-3 border-t border-slate-800/50">
                <button className="flex-1 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded text-xs font-medium transition-colors flex items-center justify-center border border-slate-800"><ExternalLink size={12} className="mr-1"/> View</button>
                <button className="flex-1 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded text-xs font-medium transition-colors flex items-center justify-center border border-slate-800"><Download size={12} className="mr-1"/> DL</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSecurityTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Core Auth Settings */}
        <div className="space-y-6 lg:col-span-1">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-slate-200 mb-6 flex items-center border-b border-slate-800 pb-4"><Key size={20} className="mr-2 text-purple-400" /> Admin Authentication</h3>
            <div className="space-y-4">
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center">
                <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-full flex items-center justify-center mx-auto mb-3"><Lock size={24} /></div>
                <h4 className="text-slate-200 font-bold mb-1">Master Password</h4>
                <p className="text-xs text-slate-400 mb-4 px-4">Required for destructive actions. Last changed 45 days ago.</p>
                <button onClick={() => toggleModal('pass', true)} className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-medium transition-colors">
                  Change Password
                </button>
              </div>
              <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl text-center">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-3"><Smartphone size={24} /></div>
                <h4 className="text-slate-200 font-bold mb-1">Two-Factor (2FA)</h4>
                <p className="text-xs text-emerald-400/80 mb-4 px-4">Active via Email OTP. Highly recommended to keep enabled.</p>
                <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-medium transition-colors">
                  Manage 2FA
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* API & Developers */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-200 flex items-center"><Code size={20} className="mr-2 text-orange-400" /> Developer API Keys</h3>
                <p className="text-sm text-slate-400 mt-1">Authenticate programmatic requests to your EduVerse instance.</p>
              </div>
              <button onClick={generateApiKey} disabled={loaders.apiKey} className="px-4 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-orange-500/20 flex items-center whitespace-nowrap disabled:bg-slate-800 disabled:text-slate-500">
                {loaders.apiKey ? <Loader2 size={16} className="animate-spin" /> : <><Plus size={16} className="mr-1"/> Generate Key</>}
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-slate-500 border-b border-slate-800">
                    <th className="pb-3 font-medium">Name / Prefix</th>
                    <th className="pb-3 font-medium">Permissions</th>
                    <th className="pb-3 font-medium hidden md:table-cell">Created / Last Used</th>
                    <th className="pb-3 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50 text-slate-300">
                  {apiKeys.map(key => (
                    <tr key={key.id} className={`hover:bg-slate-800/30 transition-colors ${key.status==='Revoked'?'opacity-50':''}`}>
                      <td className="py-3">
                        <p className="font-bold text-slate-200">{key.name}</p>
                        <p className="font-mono text-xs text-orange-400 bg-orange-400/10 inline-block px-1.5 py-0.5 rounded mt-1">{key.prefix}</p>
                      </td>
                      <td className="py-3">
                        <div className="flex gap-1 flex-wrap">
                          {key.scopes.map(s => <span key={s} className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded text-[10px] uppercase font-bold">{s}</span>)}
                        </div>
                      </td>
                      <td className="py-3 hidden md:table-cell">
                        <p className="text-slate-300">{key.created}</p>
                        <p className="text-xs text-slate-500">Used: {key.lastUsed}</p>
                      </td>
                      <td className="py-3 text-right">
                        {key.status === 'Active' ? (
                          <button className="px-3 py-1 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded text-xs font-bold transition-colors">Revoke</button>
                        ) : (
                          <span className="text-xs text-slate-500 font-bold uppercase">Revoked</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Webhooks Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-200 flex items-center"><LinkIcon size={20} className="mr-2 text-pink-400" /> Event Webhooks</h3>
                <p className="text-sm text-slate-400 mt-1">Receive real-time HTTP POST payloads when events happen.</p>
              </div>
              <button onClick={() => toggleModal('addWebhook', true)} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg text-sm font-medium transition-colors flex items-center">
                <Plus size={16} className="mr-1"/> Add Endpoint
              </button>
            </div>
            <div className="space-y-3">
              {webhooks.map(wh => (
                <div key={wh.id} className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className={`w-2 h-2 rounded-full ${wh.status==='Healthy'?'bg-emerald-400 animate-pulse':'bg-red-500'}`}></span>
                      <p className="font-mono text-sm text-slate-300 truncate max-w-sm">{wh.endpoint}</p>
                    </div>
                    <div className="flex items-center space-x-3 text-xs mt-2">
                      <span className="text-slate-500">Events: <span className="text-pink-400">{wh.events.join(', ')}</span></span>
                      <span className="text-slate-500">|</span>
                      <span className="text-slate-500">Last Delivery: <span className={wh.status==='Healthy'?'text-emerald-400/70':'text-red-400/70'}>{wh.lastDelivery}</span></span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded transition-colors tooltip" title="Ping Test"><Zap size={14}/></button>
                    <button className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition-colors tooltip" title="Delete"><Trash2 size={14}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Full Audit Log */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
        <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900 z-10">
          <h3 className="text-lg font-semibold text-slate-200 flex items-center"><History size={20} className="mr-2 text-cyan-400" /> Security Audit Log</h3>
          <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded flex items-center text-xs font-medium transition-colors border border-slate-700">
            <Download size={14} className="mr-1.5"/> Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead>
              <tr className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
                <th className="px-6 py-3 font-medium">Event</th>
                <th className="px-6 py-3 font-medium">Actor</th>
                <th className="px-6 py-3 font-medium">Location / IP</th>
                <th className="px-6 py-3 font-medium">Timestamp</th>
                <th className="px-6 py-3 font-medium text-right">Risk Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50 text-slate-300 bg-slate-900/30">
              {MOCK_SECURITY_LOGS.slice((logPage - 1) * logsPerPage, logPage * logsPerPage).map((log) => (
                <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-200">{log.event}</td>
                  <td className="px-6 py-4 text-blue-400">{log.user}</td>
                  <td className="px-6 py-4">
                    <p className="text-slate-300">{log.location}</p>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{log.ip}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-500 text-xs">{log.time}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border ${
                      log.risk === 'Low' ? 'bg-slate-800 text-slate-400 border-slate-700' : 
                      log.risk === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 
                      'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {log.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="p-4 border-t border-slate-800 flex justify-between items-center bg-slate-950/50">
          <span className="text-xs text-slate-500">Showing page {logPage} of {Math.ceil(MOCK_SECURITY_LOGS.length / logsPerPage)}</span>
          <div className="flex space-x-1">
            <button onClick={() => setLogPage(Math.max(1, logPage - 1))} disabled={logPage === 1} className="p-1 bg-slate-800 rounded hover:bg-slate-700 disabled:opacity-50 text-slate-300"><ChevronLeft size={16}/></button>
            <button onClick={() => setLogPage(Math.min(Math.ceil(MOCK_SECURITY_LOGS.length / logsPerPage), logPage + 1))} disabled={logPage === Math.ceil(MOCK_SECURITY_LOGS.length / logsPerPage)} className="p-1 bg-slate-800 rounded hover:bg-slate-700 disabled:opacity-50 text-slate-300"><ChevronRight size={16}/></button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderNotificationsTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Comm Preferences */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg h-max">
          <h3 className="text-lg font-semibold text-slate-200 mb-6 flex items-center border-b border-slate-800 pb-4"><Bell size={20} className="mr-2 text-amber-400" /> Communication Preferences</h3>
          
          <div className="space-y-4">
            {[
              { id: 'security', title: 'Security Alerts', desc: 'Failed logins, API changes, system anomalies.', icon: ShieldAlert, color: 'text-red-400' },
              { id: 'billing', title: 'Billing Notices', desc: 'Invoices, renewals, and payment issues.', icon: CreditCard, color: 'text-emerald-400' },
              { id: 'compliance', title: 'Compliance & AI Alerts', desc: 'Predictive drop-off alerts and policy violations.', icon: Activity, color: 'text-blue-400' },
              { id: 'weeklyReport', title: 'Weekly Digest', desc: 'Automated analytics sent every Monday morning.', icon: TrendingUp, color: 'text-purple-400' }
            ].map((setting) => (
              <div key={setting.id} className="flex items-center justify-between p-4 bg-slate-950 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors">
                <div className="flex items-start space-x-4">
                  <div className={`p-2 bg-slate-900 rounded-lg border border-slate-800 ${setting.color}`}><setting.icon size={18} /></div>
                  <div>
                    <h4 className="text-slate-200 font-medium text-sm">{setting.title}</h4>
                    <p className="text-xs text-slate-500 mt-1 pr-4">{setting.desc}</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input 
                    type="checkbox" 
                    className="sr-only peer" 
                    checked={notifications[setting.id]} 
                    onChange={() => {
                      setNotifications(prev => ({...prev, [setting.id]: !prev[setting.id]}));
                      showToast('Notification preference saved.');
                    }}
                  />
                  <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500 border border-slate-700 peer-checked:border-blue-500"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Data & Compliance Center */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-slate-200 mb-6 flex items-center border-b border-slate-800 pb-4"><Database size={20} className="mr-2 text-blue-400" /> Data & Privacy Center</h3>
          
          <div className="space-y-6">
            <div className="p-5 bg-blue-500/5 border border-blue-500/20 rounded-xl">
              <h4 className="text-sm font-bold text-blue-400 mb-2">Export Organization Data</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">Download a complete cryptographic archive of all student records, faculty data, AI logs, and Web3 token ledgers associated with your institution.</p>
              <button onClick={handleDataExport} disabled={loaders.export} className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center disabled:bg-slate-800 disabled:text-slate-500">
                {loaders.export ? <Loader2 size={16} className="animate-spin" /> : <><Download size={16} className="mr-2"/> Request Data Archive (.ZIP)</>}
              </button>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-300 mb-3">Regulatory Compliance Modes</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-200">FERPA Strict Mode</p>
                    <p className="text-[10px] text-slate-500">Anonymize student data in global analytics.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={complianceConfig.ferpa} onChange={()=>setComplianceConfig({...complianceConfig, ferpa: !complianceConfig.ferpa})} />
                    <div className="w-9 h-5 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-200">GDPR Data Portability</p>
                    <p className="text-[10px] text-slate-500">Allow users to export their own data.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={complianceConfig.gdpr} onChange={()=>setComplianceConfig({...complianceConfig, gdpr: !complianceConfig.gdpr})} />
                    <div className="w-9 h-5 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-800">
                  <div>
                    <p className="text-sm text-slate-200 mb-1">Data Retention Period</p>
                    <p className="text-[10px] text-slate-500">Days before inactive logs are purged.</p>
                  </div>
                  <select value={complianceConfig.dataRetentionDays} onChange={(e)=>setComplianceConfig({...complianceConfig, dataRetentionDays: parseInt(e.target.value)})} className="bg-slate-950 border border-slate-700 text-slate-300 rounded px-2 py-1 text-xs outline-none focus:border-blue-500">
                    <option value={90}>90 Days</option>
                    <option value={365}>1 Year</option>
                    <option value={1825}>5 Years</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 relative font-sans text-slate-200 min-h-screen">
      
      {/* Global Toast */}
      {notification && (
        <div className="fixed top-8 right-8 bg-emerald-500/95 backdrop-blur-sm text-white px-5 py-4 rounded-xl shadow-[0_10px_40px_rgba(16,185,129,0.3)] flex items-center space-x-3 z-[100] border border-emerald-400/50 animate-fade-in">
          <CheckCircle2 size={20} /><span className="font-medium text-sm">{notification}</span>
        </div>
      )}

      {/* Main Header Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl relative overflow-hidden shadow-2xl">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"></div>
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="flex items-center space-x-6 relative z-10">
          <div className="relative group cursor-pointer shrink-0" onClick={() => fileInputRef.current.click()}>
            {orgData.logo ? (
              <img src={orgData.logo} alt="Org Logo" className="w-24 h-24 rounded-2xl object-cover border-4 border-slate-800 shadow-2xl bg-white" />
            ) : (
              <div className="w-24 h-24 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-2xl border-4 border-slate-800">
                {orgData.orgName.substring(0, 2).toUpperCase()}
              </div>
            )}
            <div className="absolute inset-0 bg-black/60 rounded-2xl flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border-4 border-transparent">
              <Camera size={20} className="text-white mb-1" />
              <span className="text-[10px] text-white font-bold uppercase tracking-wider">Change</span>
            </div>
            <input type="file" ref={fileInputRef} onChange={handleLogoUpload} className="hidden" accept="image/*" />
          </div>
          
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="px-2.5 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded text-[10px] font-bold uppercase tracking-wider">Verified Partner</span>
              <span className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded text-[10px] font-bold uppercase tracking-wider border border-slate-700">ID: {orgData.registrationNumber}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-100 mb-2 tracking-tight">{orgData.orgName}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-400 font-medium">
              <span className="flex items-center"><User size={14} className="mr-1.5 text-blue-400"/> Admin: {user?.first_name || 'System'} {user?.last_name || 'Administrator'}</span>
              <span className="hidden md:inline text-slate-600">•</span>
              <span className="flex items-center"><Mail size={14} className="mr-1.5 text-emerald-400"/> {orgData.contactEmail}</span>
              <span className="hidden md:inline text-slate-600">•</span>
              <span className="flex items-center"><Globe size={14} className="mr-1.5 text-purple-400"/> {orgData.domainName}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-800 mb-8 bg-slate-900/50 rounded-t-xl px-2 pt-2">
        {[
          { id: 'organization', label: 'Organization Data', icon: Building2 },
          { id: 'team', label: 'Team & RBAC', icon: Users },
          { id: 'billing', label: 'Docs & Billing', icon: CreditCard },
          { id: 'security', label: 'Security & APIs', icon: Shield },
          { id: 'notifications', label: 'Settings', icon: Settings }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center px-6 py-3.5 text-sm font-bold transition-colors border-b-2 whitespace-nowrap ${
              activeTab === tab.id ? 'border-blue-500 text-blue-400 bg-blue-500/10 rounded-t-lg' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 rounded-t-lg'
            }`}
          >
            <tab.icon size={16} className="mr-2" /> {tab.label}
          </button>
        ))}
      </div>

      {/* View Injection */}
      <div className="min-h-[500px]">
        {activeTab === 'organization' && renderOrganizationTab()}
        {activeTab === 'team' && renderTeamTab()}
        {activeTab === 'billing' && renderDocsAndBilling()}
        {activeTab === 'security' && renderSecurityTab()}
        {activeTab === 'notifications' && renderNotificationsTab()}
      </div>

      {/* ========================================== */}
      {/* GLOBAL MODALS */}
      {/* ========================================== */}

      {/* 1. Edit Organization Modal */}
      {modals.editOrg && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4 overflow-y-auto py-10">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl shadow-2xl overflow-hidden my-auto">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center sticky top-0 bg-slate-900/95 backdrop-blur-md z-10 shadow-sm">
              <div>
                <h3 className="text-xl font-bold text-slate-100 flex items-center"><Building2 className="mr-2 text-blue-400" /> Edit Organization Master Data</h3>
                <p className="text-xs text-slate-400 mt-1">Updates to these fields may require re-verification by EduVerse compliance.</p>
              </div>
              <button onClick={() => toggleModal('editOrg', false)} className="text-slate-400 hover:text-white transition-colors p-1.5 bg-slate-800 rounded-full hover:bg-slate-700"><X size={20} /></button>
            </div>
            
            <form onSubmit={handleOrgUpdate} className="p-6 md:p-8 space-y-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
              
              <div className="space-y-5">
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-2 text-blue-400 flex items-center"><Globe size={16} className="mr-2"/> 1. Basic Identity</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Legal Organization Name</label>
                    <input type="text" value={orgData.orgName} onChange={(e) => setOrgData({...orgData, orgName: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Institution Type</label>
                    <select value={orgData.orgType} onChange={(e) => setOrgData({...orgData, orgType: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500">
                      <option>Educational Institution</option><option>Corporate Training</option><option>Government Body</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Domain Name (For SSO/Email Sync)</label>
                    <input type="text" value={orgData.domainName} onChange={(e) => setOrgData({...orgData, domainName: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Public Mission Statement / Description</label>
                    <textarea rows="3" value={orgData.description} onChange={(e) => setOrgData({...orgData, description: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none"></textarea>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-2 text-emerald-400 flex items-center"><Mail size={16} className="mr-2"/> 2. Contact & Location</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Primary Admin Email</label>
                    <input type="email" value={orgData.contactEmail} onChange={(e) => setOrgData({...orgData, contactEmail: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-emerald-500" required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Primary Phone Number</label>
                    <input type="tel" value={orgData.phone} onChange={(e) => setOrgData({...orgData, phone: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-emerald-500" required />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Headquarters Physical Address</label>
                    <input type="text" value={orgData.address} onChange={(e) => setOrgData({...orgData, address: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-emerald-500" required />
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-2 text-purple-400 flex items-center"><Shield size={16} className="mr-2"/> 3. Compliance & Scale</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Registration Number</label>
                    <input type="text" value={orgData.registrationNumber} onChange={(e) => setOrgData({...orgData, registrationNumber: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500 font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">GSTIN / Tax ID</label>
                    <input type="text" value={orgData.gstin} onChange={(e) => setOrgData({...orgData, gstin: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500 font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Year Established</label>
                    <input type="text" value={orgData.yearEstablished} onChange={(e) => setOrgData({...orgData, yearEstablished: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Total Employees</label>
                    <select value={orgData.numEmployees} onChange={(e) => setOrgData({...orgData, numEmployees: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500">
                      <option>1-50</option><option>51-200</option><option>201-500</option><option>500-1000</option><option>1000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Active Students</label>
                    <select value={orgData.numStudents} onChange={(e) => setOrgData({...orgData, numStudents: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500">
                      <option>Under 1,000</option><option>1,000 - 5,000</option><option>5,000 - 15,000</option><option>15,000+</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">NAAC / Quality Rating</label>
                    <input type="text" value={orgData.naacRating} onChange={(e) => setOrgData({...orgData, naacRating: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500 font-bold text-amber-400" />
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider border-b border-slate-800 pb-2 text-amber-400 flex items-center"><Award size={16} className="mr-2"/> 4. Academic Identity</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Core Expertise / Domains</label>
                    <input type="text" value={orgData.expertise} onChange={(e) => setOrgData({...orgData, expertise: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-amber-500" placeholder="e.g. Higher Education, STEM..." />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-400 mb-1.5">Public Portfolio Link</label>
                    <input type="url" value={orgData.portfolio} onChange={(e) => setOrgData({...orgData, portfolio: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-amber-500" />
                  </div>
                </div>
              </div>
              
              <div className="pt-6 border-t border-slate-800 flex justify-end space-x-4 sticky bottom-0 bg-slate-900 pb-2">
                <button type="button" onClick={() => toggleModal('editOrg', false)} className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-bold">Cancel</button>
                <button type="submit" disabled={loaders.editOrg} className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-bold flex items-center shadow-lg shadow-blue-500/20 disabled:bg-slate-800 disabled:text-slate-500 min-w-[180px] justify-center">
                  {loaders.editOrg ? <Loader2 size={18} className="animate-spin" /> : 'Save Master Data'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Invite Team Modal */}
      {modals.inviteTeam && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/30">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Users className="mr-2 text-indigo-400" /> Invite Team Member</h3>
              <button onClick={() => toggleModal('inviteTeam', false)} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <form onSubmit={handleTeamInvite} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">Email Address</label>
                <input type="email" value={inviteEmail} onChange={(e)=>setInviteEmail(e.target.value)} placeholder="colleague@university.edu" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-indigo-500" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">Access Role</label>
                <select value={inviteRole} onChange={(e)=>setInviteRole(e.target.value)} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-indigo-500">
                  <option>Super Admin</option><option>Dept Head</option><option>Billing Admin</option><option>IT Support</option><option>Compliance</option>
                </select>
                <p className="text-[11px] text-slate-500 mt-2">Roles dictate what tabs and settings this user can see.</p>
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => toggleModal('inviteTeam', false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Cancel</button>
                <button type="submit" disabled={loaders.invite || !inviteEmail} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors font-medium flex items-center min-w-[140px] justify-center shadow-lg shadow-indigo-500/20 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none">
                  {loaders.invite ? <Loader2 size={16} className="animate-spin" /> : 'Send Invite'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. Change Password Modal */}
      {modals.pass && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/30">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Key className="mr-2 text-purple-400" /> Update Master Password</h3>
              <button onClick={() => toggleModal('pass', false)} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <form onSubmit={handlePasswordUpdate} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">Current Password</label>
                <input type="password" placeholder="••••••••" autoComplete="current-password" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500" required />
              </div>
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-400 mb-1.5">New Password</label>
                <input type="password" placeholder="••••••••" autoComplete="new-password" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-purple-500" required />
              </div>
              <div className="pt-6 border-t border-slate-800 flex justify-end space-x-3">
                <button type="button" onClick={() => toggleModal('pass', false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Cancel</button>
                <button type="submit" disabled={loaders.pass} className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors font-medium flex items-center min-w-[140px] justify-center shadow-lg shadow-purple-500/20 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none">
                  {loaders.pass ? <Loader2 size={16} className="animate-spin" /> : 'Update Security'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Add Webhook Modal */}
      {modals.addWebhook && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/30">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><LinkIcon className="mr-2 text-pink-400" /> Register Webhook</h3>
              <button onClick={() => toggleModal('addWebhook', false)} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <form onSubmit={addWebhook} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">Payload URL</label>
                <input type="url" placeholder="https://api.yoursite.com/webhook" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-pink-500 font-mono text-sm" required />
                <p className="text-[10px] text-slate-500 mt-2">Must be an HTTPS endpoint.</p>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">Events to Send</label>
                <select className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-pink-500">
                  <option>Send everything (*)</option>
                  <option>User Events (created, deleted)</option>
                  <option>Course Events (published, archived)</option>
                </select>
              </div>
              <div className="pt-6 border-t border-slate-800 flex justify-end space-x-3">
                <button type="button" onClick={() => toggleModal('addWebhook', false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Cancel</button>
                <button type="submit" disabled={loaders.webhook} className="px-6 py-2.5 bg-pink-600 hover:bg-pink-500 text-white rounded-lg transition-colors font-medium flex items-center min-w-[140px] justify-center shadow-lg shadow-pink-500/20 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none">
                  {loaders.webhook ? <Loader2 size={16} className="animate-spin" /> : 'Save Endpoint'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Change Plan Modal */}
      {modals.changePlan && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/30">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><CreditCard className="mr-2 text-emerald-400" /> Manage Subscription Tier</h3>
              <button onClick={() => toggleModal('changePlan', false)} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-700 rounded-xl p-6 bg-slate-950 relative opacity-60">
                <h4 className="text-lg font-bold text-slate-200 mb-2">Pro Tier</h4>
                <p className="text-2xl font-bold text-white mb-4">$999 <span className="text-sm font-normal text-slate-500">/ yr</span></p>
                <ul className="text-sm text-slate-400 space-y-2 mb-6">
                  <li className="flex items-center"><CheckCircle2 size={14} className="mr-2 text-emerald-500"/> 5,000 Students</li>
                  <li className="flex items-center"><CheckCircle2 size={14} className="mr-2 text-emerald-500"/> 100GB Storage</li>
                  <li className="flex items-center"><X size={14} className="mr-2 text-red-500"/> No AI Engine</li>
                </ul>
                <button className="w-full py-2 bg-slate-800 text-slate-400 rounded-lg text-sm font-bold cursor-not-allowed">Downgrade</button>
              </div>
              <div className="border-2 border-emerald-500 rounded-xl p-6 bg-gradient-to-b from-slate-900 to-slate-950 relative shadow-[0_0_20px_rgba(16,185,129,0.1)]">
                <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">Current</div>
                <h4 className="text-lg font-bold text-emerald-400 mb-2">Enterprise Tier</h4>
                <p className="text-2xl font-bold text-white mb-4">$4,999 <span className="text-sm font-normal text-slate-500">/ yr</span></p>
                <ul className="text-sm text-slate-300 space-y-2 mb-6">
                  <li className="flex items-center"><CheckCircle2 size={14} className="mr-2 text-emerald-500"/> Unlimited Students</li>
                  <li className="flex items-center"><CheckCircle2 size={14} className="mr-2 text-emerald-500"/> 1TB Storage</li>
                  <li className="flex items-center"><CheckCircle2 size={14} className="mr-2 text-emerald-500"/> Full AI Engine + Web3</li>
                </ul>
                <button className="w-full py-2 bg-emerald-600 text-white rounded-lg text-sm font-bold cursor-default">Active Plan</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. Add Branch Modal */}
      {modals.addBranch && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-800/30">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><MapPin className="mr-2 text-red-400" /> Register Branch</h3>
              <button onClick={() => toggleModal('addBranch', false)} className="text-slate-400 hover:text-white transition-colors"><X size={20} /></button>
            </div>
            <form onSubmit={addBranch} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">Branch Name</label>
                <input type="text" placeholder="e.g. London Tech Hub" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-red-500" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">Location / City</label>
                <input type="text" placeholder="London, UK" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-red-500" required />
              </div>
              <div className="pt-6 border-t border-slate-800 flex justify-end space-x-3">
                <button type="button" onClick={() => toggleModal('addBranch', false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Cancel</button>
                <button type="submit" disabled={loaders.branch} className="px-6 py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors font-medium flex items-center min-w-[140px] justify-center shadow-lg shadow-red-500/20 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none">
                  {loaders.branch ? <Loader2 size={16} className="animate-spin" /> : 'Save Branch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}