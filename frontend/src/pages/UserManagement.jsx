import React, { useState } from 'react';
import { Users, UserPlus, Upload, X, CheckCircle2, Loader2 } from 'lucide-react';

export default function UserManagement() {
  const [showModal, setShowModal] = useState(false);
  const [notification, setNotification] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  
  const [newHead, setNewHead] = useState({ name: '', dept: 'Computer Science' });
  const [deptHeads, setDeptHeads] = useState([
    { id: 1, name: 'John Doe', dept: 'Computer Science', count: 26 },
    { id: 2, name: 'Alice Smith', dept: 'Business', count: 14 }
  ]);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleImport = () => {
    setIsImporting(true);
    setTimeout(() => {
      setIsImporting(false);
      showToast('Successfully imported 245 student records.');
    }, 2000);
  };

  const handleAddHead = (e) => {
    e.preventDefault();
    if (!newHead.name) return;
    
    setDeptHeads([...deptHeads, { id: Date.now(), name: newHead.name, dept: newHead.dept, count: 0 }]);
    setNewHead({ name: '', dept: 'Computer Science' });
    setShowModal(false);
    showToast('Department Head added and permissions granted.');
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 relative">
      {notification && (
        <div className="fixed top-8 right-8 bg-emerald-500/90 text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 animate-fade-in z-50">
          <CheckCircle2 size={18} /><span>{notification}</span>
        </div>
      )}

      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 mb-1">User Management</h1>
          <p className="text-slate-400 text-sm">Manage Department Heads, Faculty, and Students</p>
        </div>
        <div className="flex space-x-3">
          <button 
            onClick={handleImport}
            disabled={isImporting}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors border border-slate-700 ${isImporting ? 'bg-slate-800 text-slate-500 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}`}
          >
            {isImporting ? <Loader2 size={18} className="animate-spin"/> : <Upload size={18} />}
            <span>{isImporting ? 'Processing CSV...' : 'Bulk Import Students'}</span>
          </button>
          <button 
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center space-x-2 transition-colors shadow-lg shadow-blue-500/20"
          >
            <UserPlus size={18} /><span>Add Dept Head</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Tier 1 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center"><Users className="mr-2 text-blue-400" size={20} /> Department Heads</h2>
          <div className="space-y-3">
            {deptHeads.map(head => (
              <div key={head.id} className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50 flex justify-between items-center">
                <div><p className="text-slate-200 font-medium text-sm">{head.name}</p><p className="text-xs text-slate-500">{head.dept}</p></div>
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded">{head.count} Faculty</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tier 2 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center"><Users className="mr-2 text-purple-400" size={20} /> Faculty Roster</h2>
          <p className="text-sm text-slate-400 mb-4">Select a department to view assigned faculty.</p>
          <select 
            onChange={(e) => showToast(`Loaded faculty for ${e.target.value}`)}
            className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-purple-500 transition-colors"
          >
            <option>Computer Science</option>
            <option>Business</option>
            <option>Physics</option>
          </select>
        </div>

        {/* Tier 3 */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center"><Users className="mr-2 text-emerald-400" size={20} /> Student Cohorts</h2>
          <p className="text-sm text-slate-400 mb-4">Assign cohorts to specific courses or departments.</p>
          <div className="p-4 border border-dashed border-slate-700 rounded-lg text-center text-slate-500 bg-slate-800/30 hover:bg-slate-800/50 transition-colors cursor-pointer">
            Click to select an active cohort.
          </div>
        </div>
      </div>

      {/* Add Dept Head Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-slate-100">Add Department Head</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleAddHead} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Full Name</label>
                <input type="text" value={newHead.name} onChange={(e) => setNewHead({...newHead, name: e.target.value})} className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500" required />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Assign Department</label>
                <select value={newHead.dept} onChange={(e) => setNewHead({...newHead, dept: e.target.value})} className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500">
                  <option>Computer Science</option>
                  <option>Business</option>
                  <option>Physics</option>
                </select>
              </div>
              <button type="submit" className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium mt-4">Save & Grant Permissions</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}