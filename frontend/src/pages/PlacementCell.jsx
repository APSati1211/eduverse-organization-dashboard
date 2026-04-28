import React, { useState } from 'react';
import { Search, Building, Eye, Briefcase, X, CheckCircle2, Loader2 } from 'lucide-react';

export default function PlacementCell() {
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [notification, setNotification] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleSearch = () => {
    if (!searchQuery) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      showToast(`Found 42 profiles matching "${searchQuery}"`);
    }, 1500);
  };

  const handleInvite = (e) => {
    e.preventDefault();
    setShowInviteModal(false);
    showToast(`Corporate Portal invitation sent to ${inviteEmail}`);
    setInviteEmail('');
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
          <h1 className="text-3xl font-bold text-slate-100 mb-1">Placement & Career Cell</h1>
          <p className="text-slate-400 text-sm">Blockchain-verified skill matching and corporate connections</p>
        </div>
        <button 
          onClick={() => setShowInviteModal(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center space-x-2 transition-colors shadow-lg shadow-blue-500/20"
        >
          <Building size={18} /><span>Invite Corporate Partner</span>
        </button>
      </div>

      {/* Skill Matcher */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center">
          <Search className="mr-2 text-blue-400" size={20} /> Skill Matcher
        </h2>
        <div className="flex space-x-4">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="e.g., 'Python', 'Data Structures', 'UI Design'" 
            className="flex-1 bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-4 py-2 outline-none focus:border-blue-500 transition-colors"
          />
          <button 
            onClick={handleSearch}
            disabled={isSearching}
            className={`px-6 py-2 rounded-lg transition-colors border border-slate-700 flex items-center space-x-2 ${isSearching ? 'bg-slate-800 text-slate-500' : 'bg-slate-800 hover:bg-slate-700 text-slate-200'}`}
          >
            {isSearching ? <Loader2 size={18} className="animate-spin" /> : <span>Search Profiles</span>}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Corporate Portal Status */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center">
            <Briefcase className="mr-2 text-purple-400" size={20} /> Active Hiring Partners
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
              <span className="text-slate-200">TechCorp Global</span>
              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded">Access Granted</span>
            </div>
          </div>
        </div>

        {/* Resume Analytics */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center">
            <Eye className="mr-2 text-emerald-400" size={20} /> Resume Analytics
          </h2>
          <div className="flex items-center justify-between p-4 border border-slate-700 rounded-lg bg-slate-800/30">
            <div>
              <p className="text-sm text-slate-400">Total Verified Profiles Viewed</p>
              <p className="text-2xl font-bold text-slate-100 mt-1">1,245</p>
            </div>
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 flex items-center justify-center rounded-full">
              <Eye size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-slate-100">Invite Hiring Partner</h3>
              <button onClick={() => setShowInviteModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Corporate Email Address</label>
                <input 
                  type="email" 
                  value={inviteEmail} 
                  onChange={(e) => setInviteEmail(e.target.value)} 
                  placeholder="hr@company.com" 
                  className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500" 
                  required 
                />
              </div>
              <button type="submit" className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium mt-4">
                Send Secure Access Link
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}