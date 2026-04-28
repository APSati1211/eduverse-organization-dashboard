import React, { useState, useEffect } from 'react';
import { 
  Send, Calendar, MessageSquare, CheckCircle2, Video, FileText, 
  Users, Bell, Mail, Smartphone, AlertTriangle, Search, Filter, 
  Clock, Plus, X, Loader2, MoreVertical, ChevronRight, Check,
  Paperclip, Image as ImageIcon, Smile, Bold, Italic, Link as LinkIcon,
  List, ListOrdered, AlignLeft, RefreshCw, ZoomIn, Play
} from 'lucide-react';

// ==========================================
// EXTENSIVE MOCK DATA
// ==========================================

const initialTemplates = [
  { id: 't1', name: 'Urgent System Outage', text: 'URGENT: EduVerse LMS is currently experiencing a partial outage. Technical teams are investigating. We expect resolution within 2 hours. Assignments due today will be extended.' },
  { id: 't2', name: 'Remedial Class Invite', text: 'Hi {Name}, based on your recent mid-term results, we highly recommend attending the Remedial Sandbox Session scheduled for this Friday. Click here to RSVP.' },
  { id: 't3', name: 'Payment Reminder', text: 'Dear Student, this is a friendly reminder that your Semester 2 tuition installment is due in 3 days. Please visit the portal to clear dues and avoid late fees.' },
  { id: 't4', name: 'New Course Announcement', text: 'Great news! "Introduction to Web3 & Smart Contracts" is now open for enrollment. As a top-performing student, you have early access to register.' }
];

const initialBroadcastHistory = [
  { id: 101, title: 'Spring Break Schedule', segment: 'Entire Organization', channels: ['Email', 'In-App'], sentAt: 'Oct 24, 10:00 AM', status: 'Delivered', openRate: '68%', clicks: '12%' },
  { id: 102, title: 'CS-101 Midterm Grades', segment: 'CS Dept Students', channels: ['Email', 'SMS'], sentAt: 'Oct 23, 02:15 PM', status: 'Delivered', openRate: '92%', clicks: '45%' },
  { id: 103, title: 'Server Maintenance Notice', segment: 'All Faculty', channels: ['Email', 'In-App', 'WhatsApp'], sentAt: 'Oct 21, 08:00 PM', status: 'Delivered', openRate: '85%', clicks: 'N/A' },
  { id: 104, title: 'Tuition Default Warning', segment: 'At-Risk (Financial)', channels: ['Email', 'SMS'], sentAt: 'Oct 20, 09:00 AM', status: 'Delivered', openRate: '45%', clicks: '8%' },
];

const initialSessions = [
  { id: 1, title: 'Advanced Algorithms Q&A', host: 'Prof. Alan Turing', date: 'Tomorrow', time: '10:00 AM - 11:30 AM', cohort: 'CS Year 3', status: 'Upcoming', platform: 'Zoom' },
  { id: 2, title: 'Financial Aid Workshop', host: 'Admin Office', date: 'Thursday', time: '02:00 PM - 03:00 PM', cohort: 'All Students', status: 'Upcoming', platform: 'Google Meet' },
  { id: 3, title: 'Faculty Portal Training', host: 'IT Support', date: 'Friday', time: '09:00 AM - 11:00 AM', cohort: 'New Faculty', status: 'Draft', platform: 'Zoom' },
];

const initialTickets = [
  { 
    id: 'T-8492', sender: 'Alex Johnson', role: 'Student', dept: 'Computer Science', subject: 'Cannot access Quiz 4', status: 'Open', priority: 'High', time: '10 mins ago',
    messages: [
      { sender: 'Alex Johnson', role: 'student', text: 'Hi, I am trying to open Quiz 4 for CS-201, but it says "Access Denied - Prerequisite not met" even though I finished Module 3.', time: '10:45 AM' },
      { sender: 'System Auto-Reply', role: 'system', text: 'Ticket received. A support agent will review your course progress shortly.', time: '10:45 AM' }
    ]
  },
  { 
    id: 'T-8491', sender: 'Dr. Sarah Jenkins', role: 'Faculty', dept: 'Physics', subject: 'Grade sync issue with LMS', status: 'Open', priority: 'Medium', time: '2 hours ago',
    messages: [
      { sender: 'Dr. Sarah Jenkins', role: 'faculty', text: 'The mid-term grades I uploaded via CSV are not reflecting on the student dashboard. Can IT force a sync?', time: '08:30 AM' }
    ]
  },
  { 
    id: 'T-8488', sender: 'Maria Garcia', role: 'Student', dept: 'Business', subject: 'Scholarship Document Upload', status: 'Pending', priority: 'Low', time: 'Yesterday',
    messages: [
      { sender: 'Maria Garcia', role: 'student', text: 'Where do I upload my tax returns for the tier 2 scholarship?', time: 'Oct 24, 02:00 PM' },
      { sender: 'Financial Aid Team', role: 'admin', text: 'Hi Maria, please navigate to Profile > Documents > Financial. You will see an upload button there.', time: 'Oct 24, 03:15 PM' },
      { sender: 'Maria Garcia', role: 'student', text: 'Found it, thank you! Uploading now.', time: 'Oct 24, 03:30 PM' }
    ]
  },
  { 
    id: 'T-8470', sender: 'TechCorp HR', role: 'Partner', dept: 'Placement', subject: 'Invalid Interview Link', status: 'Resolved', priority: 'High', time: '2 days ago',
    messages: [
      { sender: 'TechCorp HR', role: 'partner', text: 'The scheduling link provided for the campus drive is returning a 404 error.', time: 'Oct 23, 11:00 AM' },
      { sender: 'Placement Officer', role: 'admin', text: 'Apologies for the inconvenience. We have refreshed the token. Please try this new link: eduverse.com/p/tc-drive-77', time: 'Oct 23, 11:15 AM' }
    ]
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Communication() {
  // --- State Management ---
  const [activeTab, setActiveTab] = useState('Broadcasts'); // Broadcasts, Scheduler, Inbox, Templates
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });
  
  // Broadcast State
  const [segment, setSegment] = useState('All At-Risk Students');
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [channels, setChannels] = useState({ email: true, inapp: true, sms: false, whatsapp: false });
  const [broadcasts, setBroadcasts] = useState(initialBroadcastHistory);
  
  // Scheduler State
  const [sessions, setSessions] = useState(initialSessions);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  const [newSession, setNewSession] = useState({ title: '', date: '', time: '', cohort: '', platform: 'Zoom' });

  // Inbox State
  const [tickets, setTickets] = useState(initialTickets);
  const [selectedTicketId, setSelectedTicketId] = useState(initialTickets[0].id);
  const [replyText, setReplyText] = useState('');
  const [inboxFilter, setInboxFilter] = useState('All');
  
  // --- Helper Functions ---
  const showToast = (msg, type = 'success') => {
    setNotification({ show: true, message: msg, type });
    setTimeout(() => setNotification({ show: false, message: '', type: 'success' }), 4000);
  };

  const handleChannelToggle = (channel) => {
    setChannels({ ...channels, [channel]: !channels[channel] });
  };

  const applyTemplate = (templateId) => {
    const t = initialTemplates.find(x => x.id === templateId);
    if (t) {
      setSubject(t.name);
      setMessage(t.text);
      showToast(`Template "${t.name}" applied.`);
    }
  };

  // --- Actions ---
  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!message.trim() || !subject.trim()) {
      showToast('Subject and Message are required.', 'error');
      return;
    }
    
    const activeChannels = Object.keys(channels).filter(k => channels[k]).map(k => k === 'inapp' ? 'In-App' : k.charAt(0).toUpperCase() + k.slice(1));
    if (activeChannels.length === 0) {
      showToast('Select at least one delivery channel.', 'error');
      return;
    }

    setIsSending(true);
    setTimeout(() => {
      const newBroadcast = {
        id: Date.now(),
        title: subject,
        segment: segment,
        channels: activeChannels,
        sentAt: 'Just Now',
        status: 'Sending...',
        openRate: '--',
        clicks: '--'
      };
      setBroadcasts([newBroadcast, ...broadcasts]);
      setIsSending(false);
      showToast(`Broadcast queued for delivery to ${segment}`);
      setMessage('');
      setSubject('');
    }, 1500);
  };

  const handleCreateSession = (e) => {
    e.preventDefault();
    setIsScheduling(true);
    setTimeout(() => {
      const created = {
        id: Date.now(),
        ...newSession,
        host: 'Admin Office',
        status: 'Upcoming'
      };
      setSessions([created, ...sessions]);
      setIsScheduling(false);
      setShowScheduleModal(false);
      setNewSession({ title: '', date: '', time: '', cohort: '', platform: 'Zoom' });
      showToast(`Virtual Session "${created.title}" scheduled successfully.`);
    }, 1500);
  };

  const handleSendReply = () => {
    if (!replyText.trim()) return;
    
    setTickets(tickets.map(t => {
      if (t.id === selectedTicketId) {
        return {
          ...t,
          status: t.status === 'Resolved' ? 'Open' : t.status, // Reopen if resolved
          messages: [...t.messages, { sender: 'You (Admin)', role: 'admin', text: replyText, time: 'Just Now' }]
        };
      }
      return t;
    }));
    setReplyText('');
    showToast('Reply sent successfully.');
  };

  const handleResolveTicket = () => {
    setTickets(tickets.map(t => t.id === selectedTicketId ? { ...t, status: 'Resolved' } : t));
    showToast(`Ticket ${selectedTicketId} marked as resolved.`);
  };

  // --- Derived State ---
  const activeTicket = tickets.find(t => t.id === selectedTicketId);
  const filteredTickets = tickets.filter(t => inboxFilter === 'All' || t.status === inboxFilter);

  // ==========================================
  // RENDERERS: TABS
  // ==========================================

  const renderBroadcastsTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fade-in">
      
      {/* Left Col: Composer */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-100 flex items-center">
              <Send className="mr-2 text-blue-400" size={24} /> Smart Composer
            </h2>
            <div className="flex space-x-2">
              <select onChange={(e) => applyTemplate(e.target.value)} defaultValue="" className="bg-slate-950 border border-slate-700 text-slate-300 text-xs rounded-lg px-2 py-1.5 outline-none focus:border-blue-500">
                <option value="" disabled>Load Template...</option>
                {initialTemplates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
          </div>

          <form onSubmit={handleBroadcast} className="space-y-5 relative z-10">
            {/* Target & Channels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Target Segment</label>
                <select value={segment} onChange={(e) => setSegment(e.target.value)} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-all">
                  <option>Entire Organization</option>
                  <option>All Faculty</option>
                  <option>All Students</option>
                  <option>All At-Risk Students</option>
                  <option>CS Dept Students</option>
                  <option>Pending Tuition List</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Delivery Channels</label>
                <div className="flex space-x-2 bg-slate-950 border border-slate-700 rounded-lg p-1.5">
                  <button type="button" onClick={() => handleChannelToggle('email')} className={`flex-1 py-1 rounded flex items-center justify-center text-xs transition-colors ${channels.email ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`} title="Email"><Mail size={14} className="mr-1"/> Email</button>
                  <button type="button" onClick={() => handleChannelToggle('inapp')} className={`flex-1 py-1 rounded flex items-center justify-center text-xs transition-colors ${channels.inapp ? 'bg-purple-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`} title="In-App Push"><Bell size={14} className="mr-1"/> Push</button>
                  <button type="button" onClick={() => handleChannelToggle('sms')} className={`flex-1 py-1 rounded flex items-center justify-center text-xs transition-colors ${channels.sms ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:bg-slate-800'}`} title="SMS"><Smartphone size={14}/></button>
                </div>
              </div>
            </div>

            {/* Subject Line */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Subject / Heading</label>
              <input 
                type="text" value={subject} onChange={(e) => setSubject(e.target.value)} 
                placeholder="Enter subject line..." 
                className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-blue-500 transition-all font-medium"
              />
            </div>

            {/* Rich Text Editor Simulation */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5 uppercase tracking-wider">Message Content</label>
              <div className="border border-slate-700 rounded-lg overflow-hidden bg-slate-950 focus-within:border-blue-500 transition-all">
                {/* Toolbar */}
                <div className="flex items-center space-x-1 p-2 border-b border-slate-800 bg-slate-900/50">
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded"><Bold size={14}/></button>
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded"><Italic size={14}/></button>
                  <div className="w-px h-4 bg-slate-700 mx-1"></div>
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded"><LinkIcon size={14}/></button>
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded"><List size={14}/></button>
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded"><ListOrdered size={14}/></button>
                  <div className="w-px h-4 bg-slate-700 mx-1"></div>
                  <button type="button" className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded flex items-center text-xs"><span className="text-blue-400 font-mono text-[10px] bg-blue-500/10 px-1 rounded mr-1">{"{}"}</span> Variables</button>
                </div>
                {/* Text Area */}
                <textarea 
                  rows="6" value={message} onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-transparent text-slate-200 p-3 outline-none resize-none" 
                  placeholder="Type your announcement here..."
                ></textarea>
                {/* Footer */}
                <div className="flex justify-between items-center p-2 bg-slate-900/30 border-t border-slate-800 text-xs text-slate-500">
                  <div className="flex space-x-2">
                    <button type="button" className="hover:text-blue-400 flex items-center"><Paperclip size={12} className="mr-1"/> Attach</button>
                    <button type="button" className="hover:text-blue-400 flex items-center"><ImageIcon size={12} className="mr-1"/> Image</button>
                  </div>
                  <span>{message.length} characters</span>
                </div>
              </div>
            </div>

            <button 
              type="submit" disabled={isSending || !message.trim() || !subject.trim()}
              className={`w-full py-3 rounded-lg transition-all font-bold flex items-center justify-center space-x-2 shadow-lg ${
                isSending || !message.trim() || !subject.trim() ? 'bg-slate-800 text-slate-500 cursor-not-allowed shadow-none' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-blue-500/25'
              }`}
            >
              {isSending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              <span>{isSending ? 'Routing via Communication Broker...' : 'Dispatch Broadcast'}</span>
            </button>
          </form>
        </div>
      </div>

      {/* Right Col: History */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl flex flex-col h-full">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-800/20">
            <h3 className="text-lg font-bold text-slate-200 flex items-center"><Clock className="mr-2 text-slate-400" size={18}/> Delivery Logs</h3>
            <button className="text-blue-400 hover:text-blue-300 text-sm font-medium">View Reports</button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2">
            <div className="space-y-2">
              {broadcasts.map(b => (
                <div key={b.id} className="p-4 bg-slate-950/50 hover:bg-slate-800/50 border border-slate-800 rounded-lg transition-colors group">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-bold text-slate-200 line-clamp-1">{b.title}</h4>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border whitespace-nowrap ${b.status === 'Delivered' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20 animate-pulse'}`}>
                      {b.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">To: <span className="text-slate-300">{b.segment}</span> • {b.sentAt}</p>
                  
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-800/50">
                    <div className="flex space-x-1">
                      {b.channels.map((c, i) => (
                        <span key={i} className="text-[9px] px-1.5 py-0.5 bg-slate-800 text-slate-400 rounded uppercase">{c}</span>
                      ))}
                    </div>
                    <div className="flex space-x-3 text-xs">
                      <span className="text-slate-500" title="Open Rate"><EyeIcon size={12} className="inline mr-1"/>{b.openRate}</span>
                      <span className="text-slate-500" title="Click Rate"><CursorClickIcon size={12} className="inline mr-1"/>{b.clicks}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSchedulerTab = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-lg"><Video size={24} /></div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">Virtual Sessions</h2>
            <p className="text-sm text-slate-400">Manage connected Zoom & Google Meet infrastructure.</p>
          </div>
        </div>
        <button 
          onClick={() => setShowScheduleModal(true)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors font-medium flex items-center shadow-lg shadow-indigo-500/20"
        >
          <Calendar size={18} className="mr-2" /> Schedule Meeting
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map(session => (
          <div key={session.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg flex flex-col hover:border-indigo-500/50 transition-colors">
            <div className={`h-2 w-full ${session.platform === 'Zoom' ? 'bg-blue-500' : 'bg-emerald-500'}`}></div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border ${session.status === 'Upcoming' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20' : 'bg-slate-800 text-slate-400 border-slate-700'}`}>
                  {session.status}
                </span>
                <span className="text-xs font-medium text-slate-500 bg-slate-950 px-2 py-1 rounded">{session.platform}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-1">{session.title}</h3>
              <p className="text-sm text-slate-400 mb-4 flex items-center"><Users size={14} className="mr-1.5"/> {session.cohort}</p>
              
              <div className="mt-auto space-y-2 p-3 bg-slate-950/50 rounded-lg border border-slate-800/50">
                <div className="flex items-center text-sm text-slate-300"><Calendar size={14} className="mr-2 text-slate-500"/> {session.date}</div>
                <div className="flex items-center text-sm text-slate-300"><Clock size={14} className="mr-2 text-slate-500"/> {session.time}</div>
                <div className="flex items-center text-sm text-slate-300"><Users size={14} className="mr-2 text-slate-500"/> Host: {session.host}</div>
              </div>
            </div>
            <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex space-x-2">
              <button className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-sm font-medium transition-colors">Copy Link</button>
              <button className="flex-1 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded text-sm font-medium transition-colors flex items-center justify-center">
                <Play size={14} className="mr-1.5 fill-current"/> Start
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Session Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-slate-950/80 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-100 flex items-center"><Video className="mr-2 text-indigo-400" /> New Virtual Session</h3>
              <button onClick={() => setShowScheduleModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <form onSubmit={handleCreateSession} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Meeting Title</label>
                  <input type="text" required value={newSession.title} onChange={e=>setNewSession({...newSession, title: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-500" placeholder="e.g., Q1 Townhall" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Date</label>
                  <input type="date" required value={newSession.date} onChange={e=>setNewSession({...newSession, date: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-400 rounded-lg px-3 py-2 outline-none focus:border-indigo-500" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Time (Duration)</label>
                  <input type="text" required value={newSession.time} onChange={e=>setNewSession({...newSession, time: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-500" placeholder="10:00 AM - 11:00 AM" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Target Cohort / Attendees</label>
                  <input type="text" required value={newSession.cohort} onChange={e=>setNewSession({...newSession, cohort: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-500" placeholder="e.g., All Students" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Platform Integration</label>
                  <select value={newSession.platform} onChange={e=>setNewSession({...newSession, platform: e.target.value})} className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-indigo-500">
                    <option value="Zoom">Zoom Enterprise API</option>
                    <option value="Google Meet">Google Workspace API</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 border-t border-slate-800 flex justify-end space-x-3 mt-6">
                <button type="button" onClick={() => setShowScheduleModal(false)} className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg font-medium">Cancel</button>
                <button type="submit" disabled={isScheduling} className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold shadow-lg shadow-indigo-500/20 flex items-center min-w-[140px] justify-center disabled:opacity-70">
                  {isScheduling ? <Loader2 size={18} className="animate-spin"/> : 'Generate Links'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  const renderInboxTab = () => (
    <div className="h-[700px] bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex animate-fade-in shadow-xl">
      
      {/* Left Pane: Ticket List */}
      <div className="w-1/3 border-r border-slate-800 flex flex-col bg-slate-900/50">
        {/* Inbox Header */}
        <div className="p-4 border-b border-slate-800">
          <h2 className="text-lg font-bold text-slate-100 flex items-center mb-4"><MessageSquare className="mr-2 text-emerald-400" size={20}/> Support Inbox</h2>
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input type="text" placeholder="Search tickets..." className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg pl-9 pr-3 py-1.5 outline-none focus:border-emerald-500 text-sm" />
          </div>
          <div className="flex space-x-2">
            {['All', 'Open', 'Pending', 'Resolved'].map(filter => (
              <button 
                key={filter} onClick={() => setInboxFilter(filter)}
                className={`px-2.5 py-1 text-xs font-medium rounded-full transition-colors border ${inboxFilter === filter ? 'bg-slate-700 text-white border-slate-600' : 'bg-transparent text-slate-400 border-slate-800 hover:border-slate-600'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Ticket List */}
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {filteredTickets.map(ticket => (
            <div 
              key={ticket.id} 
              onClick={() => setSelectedTicketId(ticket.id)}
              className={`p-4 border-b border-slate-800 cursor-pointer transition-colors ${selectedTicketId === ticket.id ? 'bg-slate-800 border-l-4 border-l-emerald-500' : 'hover:bg-slate-800/50 border-l-4 border-l-transparent'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-sm font-bold text-slate-200 truncate pr-2">{ticket.sender}</span>
                <span className="text-[10px] text-slate-500 whitespace-nowrap">{ticket.time}</span>
              </div>
              <p className="text-xs font-medium text-slate-300 mb-2 truncate">{ticket.subject}</p>
              <div className="flex items-center space-x-2">
                <span className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${ticket.status === 'Resolved' ? 'bg-slate-800 text-slate-500' : ticket.status === 'Open' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-yellow-500/10 text-yellow-400'}`}>{ticket.status}</span>
                <span className={`text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${ticket.priority === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-slate-800 text-slate-400'}`}>{ticket.priority} Prio</span>
              </div>
            </div>
          ))}
          {filteredTickets.length === 0 && (
            <div className="p-8 text-center text-slate-500">No tickets found.</div>
          )}
        </div>
      </div>

      {/* Right Pane: Ticket Detail & Chat */}
      {activeTicket ? (
        <div className="w-2/3 flex flex-col bg-slate-950 relative">
          {/* Thread Header */}
          <div className="p-4 border-b border-slate-800 bg-slate-900 flex justify-between items-center shadow-sm z-10">
            <div>
              <h3 className="text-lg font-bold text-slate-100">{activeTicket.subject}</h3>
              <p className="text-sm text-slate-400 flex items-center mt-1">
                <span className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded text-xs mr-2">{activeTicket.id}</span>
                {activeTicket.sender} • {activeTicket.role} • {activeTicket.dept}
              </p>
            </div>
            <div className="flex space-x-2">
              {activeTicket.status !== 'Resolved' && (
                <button onClick={handleResolveTicket} className="px-3 py-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 rounded text-sm font-medium transition-colors flex items-center">
                  <Check size={14} className="mr-1" /> Mark Resolved
                </button>
              )}
              <button className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded transition-colors"><MoreVertical size={18}/></button>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeTicket.messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'admin' ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center space-x-2 mb-1 px-1">
                  <span className="text-xs font-semibold text-slate-400">{msg.sender}</span>
                  <span className="text-[10px] text-slate-600">{msg.time}</span>
                </div>
                <div className={`p-4 max-w-[85%] rounded-2xl text-sm shadow-sm ${
                  msg.role === 'admin' 
                    ? 'bg-emerald-600 text-white rounded-tr-sm' 
                    : msg.role === 'system'
                    ? 'bg-slate-800/80 text-slate-300 border border-slate-700/50 rounded-tl-sm italic'
                    : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-tl-sm'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Reply Box */}
          <div className="p-4 bg-slate-900 border-t border-slate-800 z-10">
            {activeTicket.status === 'Resolved' ? (
              <div className="p-3 text-center text-sm text-slate-500 bg-slate-950 border border-slate-800 rounded-lg">
                This ticket has been resolved. Sending a new message will reopen it.
              </div>
            ) : null}
            <div className={`border rounded-xl bg-slate-950 overflow-hidden transition-colors mt-2 ${replyText ? 'border-emerald-500/50' : 'border-slate-700'}`}>
              <textarea 
                rows="3" value={replyText} onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply to user..." 
                className="w-full bg-transparent text-slate-200 p-3 outline-none resize-none text-sm"
              ></textarea>
              <div className="flex justify-between items-center p-2 bg-slate-900/50 border-t border-slate-800">
                <div className="flex space-x-1">
                  <button className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded"><Paperclip size={16}/></button>
                  <button className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded"><Smile size={16}/></button>
                </div>
                <button 
                  onClick={handleSendReply} disabled={!replyText.trim()}
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-500 text-white rounded-lg text-sm font-bold flex items-center transition-colors"
                >
                  Send Reply <Send size={14} className="ml-1.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-2/3 flex flex-col items-center justify-center bg-slate-950 text-slate-500 p-8 text-center">
          <MessageSquare size={48} className="mb-4 opacity-20"/>
          <p className="text-lg font-medium">No ticket selected</p>
          <p className="text-sm mt-2 max-w-sm">Select a ticket from the left panel to view the conversation history and respond.</p>
        </div>
      )}
    </div>
  );

  // Fake icon components for history table
  const EyeIcon = ({size, className}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>;
  const CursorClickIcon = ({size, className}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 22l-7.5-7.5"></path><path d="M22 22v-6"></path><path d="M22 22h-6"></path><path d="M2 12A10 10 0 1 1 12 22"></path></svg>;

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 relative min-h-screen font-sans text-slate-200">
      
      {/* Toast Notification */}
      {notification.show && (
        <div className={`fixed top-8 right-8 px-5 py-4 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in z-[100] border ${
          notification.type === 'error' ? 'bg-red-950/90 border-red-500/50 text-red-200' : 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200'
        }`}>
          {notification.type === 'error' ? <AlertTriangle size={20} className="text-red-400" /> : <CheckCircle2 size={20} className="text-emerald-400" />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      {/* --- Page Header --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2">
        <div>
          <h1 className="text-3xl font-bold text-slate-100 mb-2 flex items-center">
            <MessageSquare className="mr-3 text-blue-500" size={32} /> Communication Hub
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl">
            Centralized platform for targeted broadcasts, virtual session scheduling, and student/faculty support ticketing.
          </p>
        </div>
      </div>

      {/* --- Main Dashboard Tabs --- */}
      <div className="flex overflow-x-auto scrollbar-hide border-b border-slate-800 mb-6">
        {['Broadcasts', 'Scheduler', 'Support Inbox'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap flex items-center ${
              activeTab === tab ? 'border-blue-500 text-blue-400 bg-blue-500/5' : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            {tab === 'Support Inbox' && tickets.filter(t=>t.status==='Open').length > 0 && (
              <span className="mr-2 w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            )}
            {tab}
          </button>
        ))}
      </div>

      {/* --- Render Active View --- */}
      <div className="min-h-[500px]">
        {activeTab === 'Broadcasts' && renderBroadcastsTab()}
        {activeTab === 'Scheduler' && renderSchedulerTab()}
        {activeTab === 'Support Inbox' && renderInboxTab()}
      </div>

    </div>
  );
}