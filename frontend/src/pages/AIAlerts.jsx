import React, { useState } from 'react';
import { 
  ShieldAlert, Plus, X, CheckCircle2, AlertTriangle, 
  BrainCircuit, Activity, Filter, Search, Play, Pause, 
  Trash2, Clock, Save, Download, FileText,
  UserCheck, AlertCircle, RefreshCw, Zap
} from 'lucide-react';

// ==========================================
// MOCK DATA SETUP
// ==========================================

const initialRules = [
  { 
    id: 1, name: 'High Failure Rate Warning', category: 'Academic', 
    metric: 'Course_Failure_Rate', operator: '>', value: '20%', 
    actionType: 'Notify Role', actionTarget: 'Dept_Head', 
    status: 'Active', triggerCount: 14, lastFired: '2 hours ago' 
  },
  { 
    id: 2, name: 'Chronic Absenteeism', category: 'Behavioral', 
    metric: 'Student_Absence', operator: '>', value: '3_Days', 
    actionType: 'Flag Account', actionTarget: 'At-Risk Roster', 
    status: 'Active', triggerCount: 89, lastFired: '10 mins ago' 
  },
  { 
    id: 3, name: 'Suspicious Login Location', category: 'System', 
    metric: 'Geo_Variance', operator: '!=', value: 'Base_Region', 
    actionType: 'Require 2FA', actionTarget: 'User', 
    status: 'Paused', triggerCount: 0, lastFired: 'Never' 
  },
  { 
    id: 4, name: 'Overdue Tuition Payment', category: 'Financial', 
    metric: 'Payment_Delay', operator: '>', value: '15_Days', 
    actionType: 'Send Email', actionTarget: 'Student_Billing', 
    status: 'Active', triggerCount: 42, lastFired: '1 day ago' 
  }
];

const initialAlerts = [
  { id: 101, title: 'Mid-Term Grading Overdue', dept: 'Physics', severity: 'High', status: 'Open', time: '1 hour ago', desc: 'Faculty in Physics 101 have not submitted mid-term grades past the 48-hour deadline.' },
  { id: 102, title: 'Unusual Dropout Spike', dept: 'Computer Science', severity: 'Critical', status: 'Open', time: '3 hours ago', desc: 'CS-204 saw a 12% drop in enrollment within a 24 hour period.' },
  { id: 103, title: 'Server Load Threshold', dept: 'System', severity: 'Medium', status: 'Open', time: '5 hours ago', desc: 'LMS Video streaming cluster is operating at 88% capacity.' },
  { id: 104, title: 'Multiple Failed Logins', dept: 'System', severity: 'Low', status: 'Resolved', time: '1 day ago', desc: 'User ID 4092 failed biometric auth 5 times.' }
];

const initialInsights = [
  { id: 1, title: 'Predictive Drop-off', desc: 'Data shows students who miss quiz #2 have an 80% chance of failing the course.', suggestion: 'Create rule to auto-schedule remedial session if Quiz 2 is missed.', confidence: '94%' },
  { id: 2, title: 'Engagement Plateau', desc: 'Average video watch time has decreased by 15% this week across all departments.', suggestion: 'Deploy Gamification Challenge to boost weekend watch hours.', confidence: '88%' }
];

const initialLogs = [
  { id: 1, user: 'John Doe (Admin)', action: 'Deployed new rule', target: 'Low Attendance Flag', time: '2026-03-31 10:42 AM' },
  { id: 2, user: 'System AI', action: 'Auto-resolved alert', target: 'Server Load Threshold', time: '2026-03-31 09:15 AM' },
  { id: 3, user: 'Sarah Jenkins', action: 'Paused rule', target: 'Suspicious Login Location', time: '2026-03-30 04:20 PM' },
  { id: 4, user: 'John Doe (Admin)', action: 'Exported Rules JSON', target: 'System', time: '2026-03-29 11:00 AM' }
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function AIAlerts() {
  // --- State Management ---
  const [notification, setNotification] = useState({ show: false, msg: '', type: 'success' });
  const [activeTab, setActiveTab] = useState('Rules'); // Rules, Alerts, Logs
  
  // Data States
  const [rules, setRules] = useState(initialRules);
  const [alerts, setAlerts] = useState(initialAlerts);
  const [insights, setInsights] = useState(initialInsights);
  const [logs, setLogs] = useState(initialLogs);
  
  // Filtering & Searching
  const [ruleSearch, setRuleSearch] = useState('');
  const [ruleFilter, setRuleFilter] = useState('All');
  
  // Modals
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);
  
  // Rule Builder Form State
  const [ruleForm, setRuleForm] = useState({
    name: '', category: 'Academic', metric: '', operator: '>', value: '', actionType: 'Notify Role', actionTarget: ''
  });

  // --- Helper Functions ---
  const showToast = (msg, type = 'success') => {
    setNotification({ show: true, msg, type });
    setTimeout(() => setNotification({ show: false, msg: '', type: 'success' }), 4000);
  };

  const logAction = (action, target) => {
    const newLog = {
      id: Date.now(),
      user: 'Current Admin',
      action, target,
      time: new Date().toLocaleString()
    };
    setLogs([newLog, ...logs]);
  };

  // --- Handlers ---
  const handleToggleRuleStatus = (id) => {
    setRules(rules.map(rule => {
      if (rule.id === id) {
        const newStatus = rule.status === 'Active' ? 'Paused' : 'Active';
        showToast(`Rule "${rule.name}" is now ${newStatus}.`, 'success');
        logAction(`${newStatus === 'Active' ? 'Activated' : 'Paused'} rule`, rule.name);
        return { ...rule, status: newStatus };
      }
      return rule;
    }));
  };

  const handleDeleteRule = (id, name) => {
    setRules(rules.filter(rule => rule.id !== id));
    showToast(`Rule "${name}" deleted successfully.`, 'success');
    logAction('Deleted rule', name);
  };

  const handleDeployRule = (e) => {
    e.preventDefault();
    if (!ruleForm.name || !ruleForm.metric || !ruleForm.value || !ruleForm.actionTarget) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }

    const newRule = {
      id: Date.now(),
      ...ruleForm,
      status: 'Active',
      triggerCount: 0,
      lastFired: 'Never'
    };

    setRules([newRule, ...rules]);
    setShowRuleModal(false);
    setRuleForm({ name: '', category: 'Academic', metric: '', operator: '>', value: '', actionType: 'Notify Role', actionTarget: '' });
    showToast(`AI Rule "${newRule.name}" successfully deployed.`);
    logAction('Deployed new rule', newRule.name);
  };

  const handleAcceptInsight = (insight) => {
    setInsights(insights.filter(i => i.id !== insight.id));
    setRuleForm({
      name: `Auto: ${insight.title}`,
      category: 'Academic',
      metric: 'AI_Prediction_Trigger',
      operator: '==',
      value: 'True',
      actionType: 'Notify Role',
      actionTarget: 'Admin'
    });
    setShowRuleModal(true);
    showToast('Insight mapped to Rule Builder. Please review and deploy.');
  };

  const handleResolveAlert = (e) => {
    e.preventDefault();
    setAlerts(alerts.map(a => a.id === selectedAlert.id ? { ...a, status: 'Resolved' } : a));
    setShowResolveModal(false);
    setSelectedAlert(null);
    showToast(`Alert #${selectedAlert.id} marked as resolved.`);
    logAction('Resolved alert', selectedAlert.title);
  };

  const handleExport = () => {
    showToast('Exporting Rules configuration to CSV...');
    logAction('Exported Data', 'Rules CSV');
  };

  // --- Filter Logic ---
  const filteredRules = rules.filter(rule => {
    const matchesSearch = rule.name.toLowerCase().includes(ruleSearch.toLowerCase()) || rule.metric.toLowerCase().includes(ruleSearch.toLowerCase());
    const matchesCategory = ruleFilter === 'All' || rule.category === ruleFilter;
    return matchesSearch && matchesCategory;
  });

  const openAlerts = alerts.filter(a => a.status === 'Open');
  const resolvedAlerts = alerts.filter(a => a.status === 'Resolved');

  // ==========================================
  // RENDERERS
  // ==========================================

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 relative min-h-screen font-sans text-slate-200">
      
      {/* --- Toast Notification --- */}
      {notification.show && (
        <div className={`fixed top-8 right-8 px-5 py-4 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in z-[100] border ${
          notification.type === 'error' ? 'bg-red-950/90 border-red-500/50 text-red-200' : 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
        }`}>
          {notification.type === 'error' ? <AlertTriangle size={20} className="text-red-400" /> : <CheckCircle2 size={20} className="text-emerald-400" />}
          <span className="font-medium">{notification.msg}</span>
        </div>
      )}

      {/* --- Header --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-blue-500/20 rounded-lg"><BrainCircuit className="text-blue-400" size={28} /></div>
            <h1 className="text-3xl font-bold text-slate-100">AI Alerts & Rules Engine</h1>
          </div>
          <p className="text-slate-400 text-sm max-w-2xl">
            Configure predictive monitoring, set up automated compliance triggers, and resolve AI-flagged system anomalies in real-time.
          </p>
        </div>
        <div className="flex space-x-3">
          <button onClick={handleExport} className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg flex items-center space-x-2 transition-colors">
            <Download size={18} /><span>Export Config</span>
          </button>
          <button onClick={() => setShowRuleModal(true)} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center space-x-2 transition-colors shadow-lg shadow-blue-500/20 font-medium">
            <Plus size={18} /><span>Build New Rule</span>
          </button>
        </div>
      </div>

      {/* --- Top Metrics Dashboard --- */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400"><Activity size={24} /></div>
          <div><p className="text-slate-400 text-sm">Active Rules</p><p className="text-2xl font-bold text-slate-100">{rules.filter(r => r.status === 'Active').length}</p></div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center text-red-400"><ShieldAlert size={24} /></div>
          <div><p className="text-slate-400 text-sm">Open Alerts</p><p className="text-2xl font-bold text-slate-100">{openAlerts.length}</p></div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400"><Zap size={24} /></div>
          <div><p className="text-slate-400 text-sm">Triggers (24h)</p><p className="text-2xl font-bold text-slate-100">145</p></div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400"><CheckCircle2 size={24} /></div>
          <div><p className="text-slate-400 text-sm">System Health</p><p className="text-2xl font-bold text-slate-100">98.2%</p></div>
        </div>
      </div>

      {/* --- AI Insights Section --- */}
      {insights.length > 0 && (
        <div className="bg-gradient-to-r from-indigo-950/40 to-purple-950/40 border border-indigo-500/20 rounded-xl p-6 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
          <h2 className="text-lg font-bold text-indigo-300 mb-4 flex items-center"><BrainCircuit className="mr-2" size={20} /> AI Predictive Insights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
            {insights.map(insight => (
              <div key={insight.id} className="bg-slate-900/80 border border-indigo-500/30 rounded-lg p-5 hover:border-indigo-400/50 transition-colors backdrop-blur-sm">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-slate-100 font-semibold text-md">{insight.title}</h3>
                  <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 text-xs font-bold rounded-full">Confidence: {insight.confidence}</span>
                </div>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{insight.desc}</p>
                <div className="p-3 bg-indigo-950/30 rounded border border-indigo-500/20 text-xs text-indigo-200 mb-4 font-mono">
                  Suggestion: {insight.suggestion}
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => handleAcceptInsight(insight)} className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded transition-colors font-medium">Adopt Rule</button>
                  <button onClick={() => setInsights(insights.filter(i => i.id !== insight.id))} className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded transition-colors tooltip" title="Dismiss Insight"><X size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* --- Main Dashboard Tabs --- */}
      <div className="flex border-b border-slate-800 mb-6">
        {['Rules', 'Compliance Watch', 'Audit Logs'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === tab ? 'border-blue-500 text-blue-400 bg-blue-500/5' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            {tab}
            {tab === 'Compliance Watch' && openAlerts.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-red-500/20 text-red-400 rounded-full text-xs">{openAlerts.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* ========================================== */}
      {/* TAB 1: RULES ENGINE */}
      {/* ========================================== */}
      {activeTab === 'Rules' && (
        <div className="space-y-6 animate-fade-in">
          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-4 justify-between bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input 
                type="text" 
                value={ruleSearch} onChange={(e) => setRuleSearch(e.target.value)}
                placeholder="Search rules by name or metric..." 
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="text-slate-500" size={18} />
              <select value={ruleFilter} onChange={(e) => setRuleFilter(e.target.value)} className="bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500 text-sm">
                <option value="All">All Categories</option>
                <option value="Academic">Academic</option>
                <option value="Behavioral">Behavioral</option>
                <option value="Financial">Financial</option>
                <option value="System">System</option>
              </select>
            </div>
          </div>

          {/* Rules List Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredRules.map(rule => (
              <div key={rule.id} className={`bg-slate-900 border rounded-xl overflow-hidden transition-all ${rule.status === 'Active' ? 'border-slate-700 hover:border-blue-500/50' : 'border-slate-800 opacity-75'}`}>
                {/* Rule Header */}
                <div className="p-5 border-b border-slate-800 flex justify-between items-start">
                  <div>
                    <span className={`px-2 py-1 rounded text-xs font-bold mb-2 inline-block ${
                      rule.category === 'Academic' ? 'bg-blue-500/10 text-blue-400' :
                      rule.category === 'Behavioral' ? 'bg-purple-500/10 text-purple-400' :
                      rule.category === 'System' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-orange-500/10 text-orange-400'
                    }`}>
                      {rule.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-100 line-clamp-1" title={rule.name}>{rule.name}</h3>
                  </div>
                  <div className="flex space-x-1">
                    <button onClick={() => handleToggleRuleStatus(rule.id)} className={`p-1.5 rounded-md transition-colors ${rule.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`} title={rule.status === 'Active' ? 'Pause Rule' : 'Activate Rule'}>
                      {rule.status === 'Active' ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                    <button onClick={() => handleDeleteRule(rule.id, rule.name)} className="p-1.5 bg-slate-800 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors" title="Delete Rule">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Rule Logic Display */}
                <div className="p-5 bg-slate-950/50 font-mono text-sm space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-purple-400 font-bold">IF</span>
                    <span className="px-2 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-300">{rule.metric}</span>
                    <span className="text-pink-400 font-bold">{rule.operator}</span>
                    <span className="px-2 py-0.5 bg-slate-800 rounded border border-slate-700 text-green-300">"{rule.value}"</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-blue-400 font-bold">THEN</span>
                    <span className="px-2 py-0.5 bg-slate-800 rounded border border-slate-700 text-orange-300">{rule.actionType}</span>
                    <span className="text-slate-500">➜</span>
                    <span className="px-2 py-0.5 bg-slate-800 rounded border border-slate-700 text-slate-300">{rule.actionTarget}</span>
                  </div>
                </div>

                {/* Rule Metrics */}
                <div className="px-5 py-3 border-t border-slate-800 bg-slate-900 flex justify-between items-center text-xs text-slate-400">
                  <span className="flex items-center"><Activity size={12} className="mr-1" /> Fired: {rule.triggerCount} times</span>
                  <span className="flex items-center"><Clock size={12} className="mr-1" /> Last: {rule.lastFired}</span>
                </div>
              </div>
            ))}
            
            {filteredRules.length === 0 && (
              <div className="col-span-full py-12 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/50">
                <Search size={48} className="mb-4 opacity-50" />
                <p className="text-lg">No rules found matching your criteria.</p>
                <button onClick={() => {setRuleSearch(''); setRuleFilter('All');}} className="mt-4 text-blue-400 hover:underline">Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* TAB 2: COMPLIANCE WATCH */}
      {/* ========================================== */}
      {activeTab === 'Compliance Watch' && (
        <div className="space-y-6 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Active Alerts List */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-xl font-bold text-slate-100 flex items-center"><AlertTriangle className="mr-2 text-red-400" size={24}/> Requires Attention</h2>
              {openAlerts.length === 0 ? (
                <div className="p-8 border-2 border-dashed border-slate-800 rounded-xl bg-slate-900/50 text-center text-emerald-400 flex flex-col items-center">
                  <ShieldAlert size={48} className="mb-4 opacity-50" />
                  <p className="text-lg font-medium">All clear! No active compliance alerts.</p>
                </div>
              ) : (
                openAlerts.map(alert => (
                  <div key={alert.id} className="bg-slate-900 border-l-4 border-l-red-500 border-y border-r border-slate-800 rounded-r-xl p-5 hover:bg-slate-800/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          alert.severity === 'Critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                          alert.severity === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                          'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}>{alert.severity}</span>
                        <h3 className="text-lg font-bold text-slate-100">{alert.title}</h3>
                      </div>
                      <span className="text-xs text-slate-500 flex items-center"><Clock size={12} className="mr-1" />{alert.time}</span>
                    </div>
                    <p className="text-sm text-slate-400 mb-4">{alert.desc}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-medium text-slate-500 bg-slate-950 px-2 py-1 rounded border border-slate-800">Dept: {alert.dept}</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded transition-colors">Ignore</button>
                        <button onClick={() => {setSelectedAlert(alert); setShowResolveModal(true);}} className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded transition-colors shadow-lg shadow-blue-500/20">Resolve Issue</button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Resolved Log Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 h-full">
                <h2 className="text-lg font-bold text-slate-200 mb-4 flex items-center"><CheckCircle2 className="mr-2 text-emerald-400" size={20}/> Recently Resolved</h2>
                <div className="space-y-4">
                  {resolvedAlerts.map(alert => (
                    <div key={alert.id} className="p-3 bg-slate-950 border border-slate-800 rounded-lg opacity-75">
                      <h4 className="text-sm font-semibold text-slate-300 line-clamp-1">{alert.title}</h4>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-slate-500">Resolved: {alert.time}</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 rounded">Closed</span>
                      </div>
                    </div>
                  ))}
                  {resolvedAlerts.length === 0 && <p className="text-sm text-slate-500 text-center py-4">No recently resolved alerts.</p>}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* TAB 3: AUDIT LOGS */}
      {/* ========================================== */}
      {activeTab === 'Audit Logs' && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden animate-fade-in">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-800/20">
            <h2 className="text-lg font-bold text-slate-200 flex items-center"><FileText className="mr-2 text-slate-400" size={20}/> System Audit Trail</h2>
            <button className="text-sm text-blue-400 hover:underline flex items-center"><RefreshCw size={14} className="mr-1" /> Refresh Logs</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <th className="px-6 py-4 font-medium">Timestamp</th>
                  <th className="px-6 py-4 font-medium">Actor</th>
                  <th className="px-6 py-4 font-medium">Action Event</th>
                  <th className="px-6 py-4 font-medium">Target Resource</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50 text-slate-300">
                {logs.map(log => (
                  <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-slate-500 text-xs font-mono">{log.time}</td>
                    <td className="px-6 py-4 whitespace-nowrap flex items-center">
                      <UserCheck size={14} className="mr-2 text-slate-500" /> {log.user}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-200">{log.action}</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-950 border border-slate-800 rounded text-xs">{log.target}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* MODALS */}
      {/* ========================================== */}

      {/* Modal: Build New Rule */}
      {showRuleModal && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-3xl shadow-2xl my-8">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center sticky top-0 bg-slate-900 z-10 rounded-t-2xl">
              <h3 className="text-2xl font-bold text-slate-100 flex items-center"><BrainCircuit className="mr-2 text-blue-500" /> Rule Builder</h3>
              <button onClick={() => setShowRuleModal(false)} className="text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition-colors"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleDeployRule} className="p-6 space-y-8">
              {/* General Settings */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2">1. General Info</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Rule Name</label>
                    <input type="text" value={ruleForm.name} onChange={(e) => setRuleForm({...ruleForm, name: e.target.value})} placeholder="e.g., Low Midterm Grade Alert" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors" required />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Category</label>
                    <select value={ruleForm.category} onChange={(e) => setRuleForm({...ruleForm, category: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 transition-colors">
                      <option>Academic</option>
                      <option>Behavioral</option>
                      <option>Financial</option>
                      <option>System</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Logic Builder */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2">2. Trigger Condition (IF)</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                  <div>
                    <label className="block text-xs text-purple-400 mb-1">Metric to Monitor</label>
                    <select value={ruleForm.metric} onChange={(e) => setRuleForm({...ruleForm, metric: e.target.value})} className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-purple-500" required>
                      <option value="" disabled>Select Metric...</option>
                      <option value="Course_Failure_Rate">Course Failure Rate</option>
                      <option value="Student_Absence">Student Absence (Days)</option>
                      <option value="Login_Streak">Login Streak</option>
                      <option value="Payment_Delay">Payment Delay (Days)</option>
                      <option value="Server_Load">Server Load (%)</option>
                      <option value="AI_Prediction_Trigger">AI Prediction Trigger</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-pink-400 mb-1">Operator</label>
                    <select value={ruleForm.operator} onChange={(e) => setRuleForm({...ruleForm, operator: e.target.value})} className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-pink-500">
                      <option value=">">Greater Than (&gt;)</option>
                      <option value="<">Less Than (&lt;)</option>
                      <option value="==">Equals (==)</option>
                      <option value="!=">Not Equals (!=)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-green-400 mb-1">Threshold Value</label>
                    <input type="text" value={ruleForm.value} onChange={(e) => setRuleForm({...ruleForm, value: e.target.value})} placeholder="e.g., 20%" className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-green-500 font-mono" required />
                  </div>
                </div>
              </div>

              {/* Action Builder */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 pb-2">3. Automated Action (THEN)</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/50 p-4 rounded-xl border border-slate-800">
                  <div>
                    <label className="block text-xs text-blue-400 mb-1">Action Type</label>
                    <select value={ruleForm.actionType} onChange={(e) => setRuleForm({...ruleForm, actionType: e.target.value})} className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500">
                      <option>Notify Role</option>
                      <option>Send Email</option>
                      <option>Flag Account</option>
                      <option>Require 2FA</option>
                      <option>Suspend Account</option>
                      <option>Trigger Webhook</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-orange-400 mb-1">Target Entity / Details</label>
                    <input type="text" value={ruleForm.actionTarget} onChange={(e) => setRuleForm({...ruleForm, actionTarget: e.target.value})} placeholder="e.g., Dept_Head or admin@school.edu" className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-orange-500 font-mono" required />
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-6 border-t border-slate-800 flex justify-end space-x-3 sticky bottom-0 bg-slate-900">
                <button type="button" onClick={() => setShowRuleModal(false)} className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-8 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-bold flex items-center shadow-lg shadow-blue-500/30">
                  <Save size={18} className="mr-2" /> Deploy to Active Rules
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Resolve Alert */}
      {showResolveModal && selectedAlert && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-start">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-red-500/20 text-red-400 rounded-full mt-1"><AlertCircle size={24} /></div>
                <div>
                  <h3 className="text-xl font-bold text-slate-100 leading-tight">Resolve Alert</h3>
                  <p className="text-sm text-slate-400 mt-1">ID: {selectedAlert.id} • {selectedAlert.dept}</p>
                </div>
              </div>
              <button onClick={() => setShowResolveModal(false)} className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors"><X size={20} /></button>
            </div>
            
            <form onSubmit={handleResolveAlert} className="p-6 space-y-6">
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                <h4 className="font-semibold text-slate-200 mb-2">{selectedAlert.title}</h4>
                <p className="text-sm text-slate-400">{selectedAlert.desc}</p>
              </div>

              <div>
                <label className="block text-sm text-slate-300 mb-2">Resolution Action Taken</label>
                <textarea rows="3" placeholder="Describe how this issue was handled..." className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition-colors resize-none" required></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={() => setShowResolveModal(false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium">Cancel</button>
                <button type="submit" className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors font-bold flex items-center shadow-lg shadow-emerald-500/20">
                  <CheckCircle2 size={18} className="mr-2" /> Mark as Resolved
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}