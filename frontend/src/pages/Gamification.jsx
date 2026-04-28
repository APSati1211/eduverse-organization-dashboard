import React, { useState } from 'react';
import { 
  Trophy, Target, CheckCircle2, Loader2, Zap, 
  TrendingUp, Crown, Sparkles, Shield, 
  Flame, Plus, Image as ImageIcon, Send, Clock, X, 
  Filter, Search, BarChart3, Hexagon, Gift 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Legend 
} from 'recharts';

// ==========================================
// EXTENSIVE MOCK DATA
// ==========================================

const engagementTrendData = [
  { month: 'Sep', xpEarned: 45000, activeStreaks: 1200 },
  { month: 'Oct', xpEarned: 52000, activeStreaks: 1450 },
  { month: 'Nov', xpEarned: 48000, activeStreaks: 1300 },
  { month: 'Dec', xpEarned: 61000, activeStreaks: 1800 },
  { month: 'Jan', xpEarned: 59000, activeStreaks: 1750 },
  { month: 'Feb', xpEarned: 75000, activeStreaks: 2200 },
  { month: 'Mar', xpEarned: 82000, activeStreaks: 2600 },
];

const globalLeaderboard = [
  { rank: 1, name: 'Alex Thompson', dept: 'Computer Science', xp: 14520, streak: 42, badges: 12, tier: 'Diamond' },
  { rank: 2, name: 'Maria Garcia', dept: 'Business', xp: 13800, streak: 38, badges: 10, tier: 'Platinum' },
  { rank: 3, name: 'James Wilson', dept: 'Physics', xp: 12450, streak: 45, badges: 9, tier: 'Platinum' },
  { rank: 4, name: 'Sarah Jenkins', dept: 'Engineering', xp: 11900, streak: 21, badges: 8, tier: 'Gold' },
  { rank: 5, name: 'Michael Chen', dept: 'Arts & Design', xp: 10500, streak: 15, badges: 7, tier: 'Gold' },
  { rank: 6, name: 'Emily Davis', dept: 'Mathematics', xp: 9800, streak: 12, badges: 6, tier: 'Silver' },
  { rank: 7, name: 'Robert Taylor', dept: 'Computer Science', xp: 9200, streak: 28, badges: 6, tier: 'Silver' },
  { rank: 8, name: 'Lisa Anderson', dept: 'Business', xp: 8750, streak: 10, badges: 5, tier: 'Silver' },
  { rank: 9, name: 'William Thomas', dept: 'Physics', xp: 8100, streak: 8, badges: 4, tier: 'Bronze' },
  { rank: 10, name: 'Jessica Jackson', dept: 'Engineering', xp: 7600, streak: 5, badges: 4, tier: 'Bronze' },
];

const activeQuests = [
  { id: 1, title: 'Mid-Term Marathon', desc: 'Complete 5 modules with >85% score this week.', type: 'Academic', progress: 65, total: 100, timeLeft: '2 days', reward: 'Scholar NFT', xp: 500, color: 'blue' },
  { id: 2, title: 'Weekend Warrior', desc: 'Log in and watch 2 hours of video content over the weekend.', type: 'Engagement', progress: 30, total: 100, timeLeft: '14 hours', reward: 'Dedication Badge', xp: 200, color: 'orange' },
  { id: 3, title: 'Peer Reviewer', desc: 'Provide constructive feedback on 3 peer assignments.', type: 'Community', progress: 80, total: 100, timeLeft: '5 days', reward: 'Community Pillar SBT', xp: 750, color: 'emerald' },
  { id: 4, title: 'Flawless Victory', desc: 'Ace a chapter quiz without any wrong answers.', type: 'Skill', progress: 10, total: 100, timeLeft: 'Ongoing', reward: 'Perfect Score Token', xp: 1000, color: 'purple' },
];

const nftInventory = [
  { id: 'NFT-001', name: 'Python Grandmaster', rarity: 'Legendary', holders: 12, supply: 50, type: 'Soulbound (SBT)', imgColor: 'from-yellow-400 to-amber-600', icon: Crown },
  { id: 'NFT-002', name: 'Hackathon Champion', rarity: 'Epic', holders: 45, supply: 'Unlimited', type: 'Transferable', imgColor: 'from-purple-500 to-pink-600', icon: Sparkles },
  { id: 'NFT-003', name: 'Consistency King', rarity: 'Rare', holders: 340, supply: 'Unlimited', type: 'Soulbound (SBT)', imgColor: 'from-blue-400 to-indigo-600', icon: Flame },
  { id: 'NFT-004', name: 'Course Pioneer', rarity: 'Rare', holders: 120, supply: 500, type: 'Soulbound (SBT)', imgColor: 'from-emerald-400 to-teal-600', icon: Target },
  { id: 'NFT-005', name: 'First Login', rarity: 'Common', holders: 4520, supply: 'Unlimited', type: 'Transferable', imgColor: 'from-slate-400 to-slate-600', icon: Shield },
];

// Tailwind Color Map to prevent dynamic class purging
const questColorMap = {
  blue: { wrapper: 'hover:border-blue-500/30', badgeBg: 'bg-blue-500/10', badgeText: 'text-blue-400', bar: 'bg-blue-500', iconColor: 'text-blue-500' },
  orange: { wrapper: 'hover:border-orange-500/30', badgeBg: 'bg-orange-500/10', badgeText: 'text-orange-400', bar: 'bg-orange-500', iconColor: 'text-orange-500' },
  emerald: { wrapper: 'hover:border-emerald-500/30', badgeBg: 'bg-emerald-500/10', badgeText: 'text-emerald-400', bar: 'bg-emerald-500', iconColor: 'text-emerald-500' },
  purple: { wrapper: 'hover:border-purple-500/30', badgeBg: 'bg-purple-500/10', badgeText: 'text-purple-400', bar: 'bg-purple-500', iconColor: 'text-purple-500' }
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Gamification() {
  // --- State Management ---
  const [activeTab, setActiveTab] = useState('Overview'); 
  const [notification, setNotification] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Modal States
  const [showMintModal, setShowMintModal] = useState(false);
  const [showQuestModal, setShowQuestModal] = useState(false);
  const [showAirdropModal, setShowAirdropModal] = useState(false);
  const [selectedNft, setSelectedNft] = useState(null);

  // Form States
  const [nftForm, setNftForm] = useState({ name: '', description: '', rarity: 'Rare', supply: 'Unlimited', type: 'Soulbound (SBT)' });
  const [questForm, setQuestForm] = useState({ title: '', desc: '', type: 'Academic', duration: '7 days', xp: 500 });
  const [airdropForm, setAirdropForm] = useState({ segment: 'Top 10% Students', customList: '' });

  // --- Helper Functions ---
  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const simulateProcess = (action, successMsg, closeModals = true) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      if (closeModals) {
        setShowMintModal(false);
        setShowQuestModal(false);
        setShowAirdropModal(false);
      }
      showToast(successMsg);
      setNftForm({ name: '', description: '', rarity: 'Rare', supply: 'Unlimited', type: 'Soulbound (SBT)' });
      setQuestForm({ title: '', desc: '', type: 'Academic', duration: '7 days', xp: 500 });
    }, 2500);
  };

  const handleMintSubmit = (e) => {
    e.preventDefault();
    if (!nftForm.name) return;
    simulateProcess('mint', `Smart Contract Deployed! "${nftForm.name}" is now mintable on-chain.`);
  };

  const handleQuestSubmit = (e) => {
    e.preventDefault();
    if (!questForm.title) return;
    simulateProcess('quest', `Quest "${questForm.title}" is now live on the platform.`);
  };

  const handleAirdropSubmit = (e) => {
    e.preventDefault();
    simulateProcess('airdrop', `Airdrop successful! Distributed ${selectedNft?.name} to target segment.`);
  };

  const openAirdrop = (nft) => {
    setSelectedNft(nft);
    setShowAirdropModal(true);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl">
          <p className="text-slate-200 font-bold mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: <span className="font-bold">{entry.value.toLocaleString()}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // ==========================================
  // RENDERERS
  // ==========================================

  const renderOverview = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Zap size={64} className="text-amber-500" /></div>
          <p className="text-slate-400 text-sm mb-1">Total XP Distributed</p>
          <h3 className="text-3xl font-bold text-slate-100 mb-2">2.4M</h3>
          <p className="text-xs text-emerald-400 flex items-center"><TrendingUp size={12} className="mr-1" /> +15% this month</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Flame size={64} className="text-orange-500" /></div>
          <p className="text-slate-400 text-sm mb-1">Active Streaks (>7 days)</p>
          <h3 className="text-3xl font-bold text-slate-100 mb-2">2,600</h3>
          <p className="text-xs text-emerald-400 flex items-center"><TrendingUp size={12} className="mr-1" /> +400 new streaks</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Hexagon size={64} className="text-purple-500" /></div>
          <p className="text-slate-400 text-sm mb-1">Web3 Badges Minted</p>
          <h3 className="text-3xl font-bold text-slate-100 mb-2">14,520</h3>
          <p className="text-xs text-slate-400 flex items-center">Across 5 active contracts</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Target size={64} className="text-blue-500" /></div>
          <p className="text-slate-400 text-sm mb-1">Quest Completion Rate</p>
          <h3 className="text-3xl font-bold text-slate-100 mb-2">68.5%</h3>
          <p className="text-xs text-emerald-400 flex items-center"><TrendingUp size={12} className="mr-1" /> +5.2% vs last quarter</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-slate-200 flex items-center"><BarChart3 className="mr-2 text-indigo-400" size={20} /> Gamification Engagement Trends</h2>
          <select className="bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-1.5 outline-none text-sm">
            <option>Last 6 Months</option>
            <option>This Year</option>
            <option>All Time</option>
          </select>
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer>
            <AreaChart data={engagementTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorXp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorStreaks" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="month" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
              <YAxis yAxisId="left" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
              <YAxis yAxisId="right" orientation="right" stroke="#64748b" tick={{fill: '#64748b', fontSize: 12}} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }} />
              <Area yAxisId="left" type="monotone" dataKey="xpEarned" name="Total XP Earned" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorXp)" />
              <Area yAxisId="right" type="monotone" dataKey="activeStreaks" name="Active Streaks" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorStreaks)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );

  const renderLeaderboard = () => (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden animate-fade-in flex flex-col">
      <div className="p-6 border-b border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-lg font-semibold text-slate-200 flex items-center"><Trophy className="mr-2 text-yellow-400" size={20} /> Global Student Rankings</h2>
        <div className="flex space-x-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input type="text" placeholder="Search student..." className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2 outline-none focus:border-blue-500 text-sm" />
          </div>
          <button className="px-3 py-2 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-700 transition-colors tooltip" title="Filter"><Filter size={16} /></button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-950/50 text-slate-400 border-b border-slate-800">
              <th className="px-6 py-4 font-medium w-16">Rank</th>
              <th className="px-6 py-4 font-medium">Student Name</th>
              <th className="px-6 py-4 font-medium">Department</th>
              <th className="px-6 py-4 font-medium">Total XP</th>
              <th className="px-6 py-4 font-medium">Current Streak</th>
              <th className="px-6 py-4 font-medium">Badges</th>
              <th className="px-6 py-4 font-medium text-right">Tier</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50 text-slate-300">
            {globalLeaderboard.map((student) => (
              <tr key={student.rank} className="hover:bg-slate-800/30 transition-colors group">
                <td className="px-6 py-4">
                  {student.rank === 1 ? <Crown size={20} className="text-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" /> : 
                   student.rank === 2 ? <Crown size={20} className="text-slate-300" /> : 
                   student.rank === 3 ? <Crown size={20} className="text-amber-600" /> : 
                   <span className="font-mono text-slate-500 pl-1">{student.rank}</span>}
                </td>
                <td className="px-6 py-4 font-bold text-slate-200">{student.name}</td>
                <td className="px-6 py-4 text-slate-400">{student.dept}</td>
                <td className="px-6 py-4 font-mono text-amber-400">{student.xp.toLocaleString()}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center text-orange-400 bg-orange-400/10 px-2 py-1 rounded-full w-max">
                    <Flame size={14} className="mr-1" /> {student.streak} Days
                  </div>
                </td>
                <td className="px-6 py-4 flex items-center space-x-1">
                  <Hexagon size={16} className="text-purple-400 fill-purple-400/20" />
                  <span className="font-bold">{student.badges}</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className={`px-3 py-1 rounded font-bold text-xs ${
                    student.tier === 'Diamond' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' :
                    student.tier === 'Platinum' ? 'bg-slate-300/20 text-slate-100 border border-slate-300/30' :
                    student.tier === 'Gold' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                    student.tier === 'Silver' ? 'bg-slate-400/20 text-slate-300 border border-slate-400/30' :
                    'bg-amber-700/20 text-amber-500 border border-amber-700/30'
                  }`}>
                    {student.tier}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-slate-800 flex justify-center bg-slate-950/30">
        <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">Load More Rankings...</button>
      </div>
    </div>
  );

  const renderQuests = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-4 rounded-xl">
        <p className="text-slate-400 text-sm">Design learning sprints and reward completion to boost retention metrics.</p>
        <button 
          onClick={() => setShowQuestModal(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg flex items-center space-x-2 transition-colors shadow-lg shadow-blue-500/20"
        >
          <Plus size={16} /><span>Create Quest</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeQuests.map(quest => {
          const colors = questColorMap[quest.color] || questColorMap.blue;
          return (
            <div key={quest.id} className={`bg-slate-900 border border-slate-800 rounded-xl p-6 transition-all flex flex-col ${colors.wrapper}`}>
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2 inline-block ${colors.badgeBg} ${colors.badgeText}`}>
                    {quest.type} Quest
                  </span>
                  <h3 className="text-xl font-bold text-slate-100">{quest.title}</h3>
                </div>
                <div className="text-right">
                  <span className="flex items-center text-xs font-medium text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                    <Clock size={12} className="mr-1" /> {quest.timeLeft}
                  </span>
                </div>
              </div>
              
              <p className="text-slate-400 text-sm mb-6 flex-1">{quest.desc}</p>
              
              <div className="mb-6">
                <div className="flex justify-between text-xs text-slate-400 mb-1.5 font-medium">
                  <span>Completion Rate</span>
                  <span>{quest.progress}%</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-2.5 border border-slate-800">
                  <div className={`h-full rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)] ${colors.bar}`} style={{ width: `${quest.progress}%` }}></div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-between items-center bg-slate-900">
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-amber-500/10 rounded-md"><Zap size={16} className="text-amber-500" /></div>
                  <span className="text-sm font-bold text-slate-200">+{quest.xp} XP</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="p-1.5 bg-purple-500/10 rounded-md"><Hexagon size={16} className="text-purple-400" /></div>
                  <span className="text-sm font-bold text-slate-200 truncate max-w-[120px]">{quest.reward}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderWeb3Studio = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/20 rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center mb-2"><Sparkles className="mr-2 text-purple-400" /> Web3 Minting Studio</h2>
          <p className="text-slate-400 text-sm max-w-2xl">Create cryptographically verifiable credentials (NFTs) or non-transferable achievement badges (Soulbound Tokens) directly on the organizational blockchain.</p>
        </div>
        <button 
          onClick={() => setShowMintModal(true)}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg flex items-center space-x-2 transition-all shadow-lg shadow-purple-500/30 whitespace-nowrap"
        >
          <Hexagon size={18} /><span>Mint New Token</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {nftInventory.map(nft => (
          <div key={nft.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden group hover:border-slate-600 transition-colors">
            <div className={`h-40 w-full bg-gradient-to-br ${nft.imgColor} relative flex items-center justify-center`}>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
              <nft.icon size={64} className="text-white/80 drop-shadow-xl" />
              <div className="absolute top-3 left-3 px-2 py-1 bg-black/40 backdrop-blur-md rounded text-[10px] font-mono text-white/90 border border-white/10 uppercase tracking-wider">
                {nft.id}
              </div>
              <div className="absolute top-3 right-3 px-2 py-1 bg-black/40 backdrop-blur-md rounded text-[10px] font-bold text-white/90 border border-white/10 uppercase">
                {nft.rarity}
              </div>
            </div>
            
            <div className="p-5">
              <h3 className="text-lg font-bold text-slate-100 mb-1">{nft.name}</h3>
              <p className="text-xs text-purple-400 font-mono mb-4">{nft.type}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Total Minted</p>
                  <p className="text-sm font-bold text-slate-200">{nft.holders}</p>
                </div>
                <div className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">Max Supply</p>
                  <p className="text-sm font-bold text-slate-200">{nft.supply}</p>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 py-2 text-sm font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 rounded transition-colors">Edit Meta</button>
                <button onClick={() => openAirdrop(nft)} className="flex-1 py-2 text-sm font-medium bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 rounded transition-colors flex items-center justify-center">
                  <Gift size={14} className="mr-1.5" /> Airdrop
                </button>
              </div>
            </div>
          </div>
        ))}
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

      {/* Header */}
      <div className="mb-6 border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-bold text-slate-100 mb-2 flex items-center">
          <Trophy className="mr-3 text-yellow-500" size={32} /> Gamification & Rewards
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl">
          Drive student engagement, construct leaderboards, and issue immutable Web3 credentials to combat drop-off and boost course completion rates.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-800 mb-8">
        {['Overview', 'Leaderboards', 'Quests & Challenges', 'Web3 Minting Studio'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
              activeTab === tab ? 'border-amber-500 text-amber-400 bg-amber-500/5' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Rendering */}
      <div className="min-h-[500px]">
        {activeTab === 'Overview' && renderOverview()}
        {activeTab === 'Leaderboards' && renderLeaderboard()}
        {activeTab === 'Quests & Challenges' && renderQuests()}
        {activeTab === 'Web3 Minting Studio' && renderWeb3Studio()}
      </div>

      {/* ========================================== */}
      {/* MODALS */}
      {/* ========================================== */}

      {/* Mint NFT Modal */}
      {showMintModal && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-purple-500/30 rounded-2xl w-full max-w-2xl shadow-[0_0_50px_rgba(168,85,247,0.15)] my-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Hexagon className="mr-2 text-purple-400" /> Create Smart Contract</h3>
              <button onClick={() => setShowMintModal(false)} disabled={isProcessing} className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors disabled:opacity-50"><X size={20} /></button>
            </div>
            <form onSubmit={handleMintSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Token Name</label>
                    <input type="text" value={nftForm.name} onChange={e=>setNftForm({...nftForm, name: e.target.value})} placeholder="e.g., React Master" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-purple-500" required disabled={isProcessing} />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Description (Stored on IPFS)</label>
                    <textarea rows="3" value={nftForm.description} onChange={e=>setNftForm({...nftForm, description: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-purple-500 resize-none text-sm" required disabled={isProcessing}></textarea>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-slate-300 mb-1.5">Rarity</label>
                      <select value={nftForm.rarity} onChange={e=>setNftForm({...nftForm, rarity: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-purple-500 text-sm" disabled={isProcessing}>
                        <option>Common</option><option>Rare</option><option>Epic</option><option>Legendary</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-slate-300 mb-1.5">Supply</label>
                      <input type="text" value={nftForm.supply} onChange={e=>setNftForm({...nftForm, supply: e.target.value})} placeholder="e.g., 100 or Unlimited" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-purple-500 text-sm" disabled={isProcessing} />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Token Type</label>
                    <div className="space-y-2">
                      <label className={`flex items-center space-x-3 p-3 border rounded-lg cursor-pointer transition-colors ${nftForm.type === 'Soulbound (SBT)' ? 'border-purple-500 bg-purple-500/10' : 'border-slate-700 bg-slate-950 hover:bg-slate-800'}`}>
                        <input type="radio" name="type" checked={nftForm.type === 'Soulbound (SBT)'} onChange={() => setNftForm({...nftForm, type: 'Soulbound (SBT)'})} className="text-purple-500 focus:ring-purple-500 bg-slate-800 border-slate-600" disabled={isProcessing}/>
                        <div>
                          <span className="block text-sm font-bold text-slate-200">Soulbound (SBT)</span>
                          <span className="block text-xs text-slate-400">Non-transferable, bound to identity.</span>
                        </div>
                      </label>
                      <label className={`flex items-center space-x-3 p-3 border rounded-lg cursor-pointer transition-colors ${nftForm.type === 'Transferable' ? 'border-purple-500 bg-purple-500/10' : 'border-slate-700 bg-slate-950 hover:bg-slate-800'}`}>
                        <input type="radio" name="type" checked={nftForm.type === 'Transferable'} onChange={() => setNftForm({...nftForm, type: 'Transferable'})} className="text-purple-500 focus:ring-purple-500 bg-slate-800 border-slate-600" disabled={isProcessing}/>
                        <div>
                          <span className="block text-sm font-bold text-slate-200">Standard NFT</span>
                          <span className="block text-xs text-slate-400">Transferable on open markets.</span>
                        </div>
                      </label>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-300 mb-1.5">Token Artwork</label>
                    <div className="h-24 border-2 border-dashed border-slate-700 rounded-lg flex flex-col items-center justify-center text-slate-500 bg-slate-950/50 hover:bg-slate-800/50 cursor-pointer transition-colors">
                      <ImageIcon size={24} className="mb-1" />
                      <span className="text-xs font-medium">Upload Image (PNG, GIF)</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowMintModal(false)} disabled={isProcessing} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium disabled:opacity-50">Cancel</button>
                <button type="submit" disabled={isProcessing} className="px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors font-bold flex items-center shadow-lg shadow-purple-500/20 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none min-w-[160px] justify-center">
                  {isProcessing ? <><Loader2 size={18} className="mr-2 animate-spin" /> Deploying...</> : 'Deploy Contract'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Create Quest Modal */}
      {showQuestModal && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-slate-900 border border-blue-500/30 rounded-2xl w-full max-w-lg shadow-[0_0_50px_rgba(59,130,246,0.15)] my-8 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Target className="mr-2 text-blue-400" /> Create Quest</h3>
              <button onClick={() => setShowQuestModal(false)} disabled={isProcessing} className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors disabled:opacity-50"><X size={20} /></button>
            </div>
            <form onSubmit={handleQuestSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1.5">Quest Title</label>
                <input type="text" value={questForm.title} onChange={e=>setQuestForm({...questForm, title: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500" required disabled={isProcessing} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1.5">Objective / Description</label>
                <textarea rows="2" value={questForm.desc} onChange={e=>setQuestForm({...questForm, desc: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500 resize-none text-sm" required disabled={isProcessing}></textarea>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-slate-300 mb-1.5">Quest Type</label>
                  <select value={questForm.type} onChange={e=>setQuestForm({...questForm, type: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500 text-sm" disabled={isProcessing}>
                    <option>Academic</option><option>Engagement</option><option>Community</option><option>Skill</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-slate-300 mb-1.5">Duration</label>
                  <select value={questForm.duration} onChange={e=>setQuestForm({...questForm, duration: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500 text-sm" disabled={isProcessing}>
                    <option>24 Hours</option><option>48 Hours</option><option>7 days</option><option>30 days</option><option>Ongoing</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1.5">XP Reward</label>
                <input type="number" value={questForm.xp} onChange={e=>setQuestForm({...questForm, xp: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2.5 outline-none focus:border-blue-500" required disabled={isProcessing} />
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowQuestModal(false)} disabled={isProcessing} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium disabled:opacity-50">Cancel</button>
                <button type="submit" disabled={isProcessing} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-bold flex items-center shadow-lg shadow-blue-500/20 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none min-w-[140px] justify-center">
                  {isProcessing ? <><Loader2 size={18} className="mr-2 animate-spin" /> Saving...</> : 'Launch Quest'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Airdrop Modal */}
      {showAirdropModal && selectedNft && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
           <div className="bg-slate-900 border border-emerald-500/30 rounded-2xl w-full max-w-md shadow-[0_0_50px_rgba(16,185,129,0.1)] my-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Gift className="mr-2 text-emerald-400" /> Token Airdrop</h3>
              <button onClick={() => setShowAirdropModal(false)} disabled={isProcessing} className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-slate-800 transition-colors disabled:opacity-50"><X size={20} /></button>
            </div>
            <form onSubmit={handleAirdropSubmit} className="p-6 space-y-4">
              <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 flex items-center space-x-4 mb-2">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${selectedNft.imgColor} flex items-center justify-center`}><selectedNft.icon size={24} className="text-white"/></div>
                <div>
                  <p className="text-xs text-slate-500">Selected Token</p>
                  <p className="text-slate-200 font-bold">{selectedNft.name}</p>
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-slate-300 mb-1.5">Target Audience Segment</label>
                <select value={airdropForm.segment} onChange={e=>setAirdropForm({...airdropForm, segment: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-emerald-500 text-sm" disabled={isProcessing}>
                  <option>Top 10% Students</option>
                  <option>All Computer Science Students</option>
                  <option>Perfect Attendance Roster</option>
                  <option>Custom Wallet List</option>
                </select>
              </div>

              {airdropForm.segment === 'Custom Wallet List' && (
                <div>
                  <label className="block text-sm text-slate-300 mb-1.5">Paste Wallets / User IDs (CSV)</label>
                  <textarea rows="3" value={airdropForm.customList} onChange={e=>setAirdropForm({...airdropForm, customList: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-2 outline-none focus:border-emerald-500 resize-none text-xs font-mono" required disabled={isProcessing}></textarea>
                </div>
              )}

              <div className="pt-4 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowAirdropModal(false)} disabled={isProcessing} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium disabled:opacity-50">Cancel</button>
                <button type="submit" disabled={isProcessing} className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors font-bold flex items-center shadow-lg shadow-emerald-500/20 disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none min-w-[150px] justify-center">
                  {isProcessing ? <><Loader2 size={18} className="mr-2 animate-spin" /> Processing...</> : <><Send size={16} className="mr-2" /> Execute Airdrop</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}