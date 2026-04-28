import React, { useState, useRef } from 'react';
import { 
  Palette, Globe, Sliders, CheckCircle2, Loader2, Upload, 
  FileBadge, Plus, Edit2, Trash2, LayoutTemplate, Image as ImageIcon, 
  Type, CheckSquare, X, Award 
} from 'lucide-react';

export default function Settings() {
  const [brandColor, setBrandColor] = useState('#3b82f6');
  const [orgLogo, setOrgLogo] = useState(null); // Added state to hold the logo
  const [notification, setNotification] = useState('');
  const [loaders, setLoaders] = useState({ logo: false, rules: false, domains: false, template: false });

  // File Input Refs
  const patternInputRef = useRef(null);
  const logoInputRef = useRef(null); // Added ref for the logo upload

  // --- Certificate Templates State ---
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [templates, setTemplates] = useState([
    { id: 1, name: 'Standard Degree Diploma', type: 'Degree', color: '#1e293b', fields: ['Student Name', 'Course Name', 'GPA', 'Issue Date', 'Signatures'], pattern: null },
    { id: 2, name: 'Bootcamp Completion', type: 'Certificate', color: '#3b82f6', fields: ['Student Name', 'Course Name', 'Issue Date', 'Signatures'], pattern: null },
    { id: 3, name: 'Dean\'s List Honors', type: 'Award', color: '#8b5cf6', fields: ['Student Name', 'Term/Year', 'GPA', 'Issue Date'], pattern: null },
  ]);

  const defaultTemplate = {
    id: null,
    name: 'New Certificate',
    type: 'Certificate',
    color: '#3b82f6',
    includeGPA: false,
    includeSignatures: true,
    includeCourseName: true,
    pattern: null
  };

  const [editingTemplate, setEditingTemplate] = useState(defaultTemplate);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const simulateSave = (type, msg) => {
    setLoaders(prev => ({ ...prev, [type]: true }));
    setTimeout(() => {
      setLoaders(prev => ({ ...prev, [type]: false }));
      showToast(msg);
    }, 1200);
  };

  // --- File Upload Handlers ---
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLoaders(prev => ({ ...prev, logo: true }));
      const reader = new FileReader();
      reader.onloadend = () => {
        setOrgLogo(reader.result);
        setLoaders(prev => ({ ...prev, logo: false }));
        showToast('Logo uploaded successfully.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePatternUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingTemplate(prev => ({ ...prev, pattern: reader.result }));
        showToast('Background pattern applied to preview.');
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Template Functions ---
  const openCreateModal = () => {
    setEditingTemplate(defaultTemplate);
    setShowTemplateModal(true);
  };

  const handleEditTemplate = (template) => {
    setEditingTemplate({
      id: template.id,
      name: template.name,
      type: template.type,
      color: template.color,
      includeGPA: template.fields.includes('GPA'),
      includeSignatures: template.fields.includes('Signatures'),
      includeCourseName: template.fields.includes('Course Name'),
      pattern: template.pattern || null
    });
    setShowTemplateModal(true);
  };

  const handleSaveTemplate = (e) => {
    e.preventDefault();
    setLoaders(prev => ({ ...prev, template: true }));
    setTimeout(() => {
      const newFields = ['Student Name', 'Issue Date'];
      if (editingTemplate.includeCourseName) newFields.push('Course Name');
      if (editingTemplate.includeGPA) newFields.push('GPA');
      if (editingTemplate.includeSignatures) newFields.push('Signatures');

      const templateData = {
        id: editingTemplate.id || Date.now(),
        name: editingTemplate.name,
        type: editingTemplate.type,
        color: editingTemplate.color,
        fields: newFields,
        pattern: editingTemplate.pattern
      };

      if (editingTemplate.id) {
        setTemplates(templates.map(t => t.id === editingTemplate.id ? templateData : t));
        showToast('Certificate template updated successfully.');
      } else {
        setTemplates([templateData, ...templates]);
        showToast('Certificate template created successfully.');
      }
      
      setLoaders(prev => ({ ...prev, template: false }));
      setShowTemplateModal(false);
    }, 1200);
  };

  const deleteTemplate = (id) => {
    setTemplates(templates.filter(t => t.id !== id));
    showToast('Template deleted successfully.');
  };

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 relative animate-fade-in min-h-screen">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-8 right-8 bg-emerald-500/95 backdrop-blur text-white px-5 py-4 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in z-[100] border border-emerald-400/50">
          <CheckCircle2 size={20} /><span className="font-medium">{notification}</span>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-1">Settings & Branding</h1>
        <p className="text-slate-400 text-sm">Configure white-labeling, learning rules, and credential templates.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* White-Labeling */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between shadow-lg">
          <div>
            <h2 className="text-lg font-semibold text-slate-200 mb-6 flex items-center border-b border-slate-800 pb-4">
              <Palette className="mr-2 text-purple-400" size={20} /> White-Labeling
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Organization Logo</label>
                
                {/* Hidden File Input */}
                <input 
                  type="file" 
                  ref={logoInputRef} 
                  onChange={handleLogoUpload} 
                  className="hidden" 
                  accept="image/*" 
                />

                <button 
                  onClick={() => logoInputRef.current.click()}
                  disabled={loaders.logo}
                  className="w-full py-3 bg-slate-950 border border-slate-700 border-dashed hover:border-blue-500 text-slate-300 rounded-xl transition-colors text-sm flex justify-center items-center group overflow-hidden"
                >
                  {loaders.logo ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : orgLogo ? (
                    <img src={orgLogo} alt="Uploaded Logo" className="h-8 object-contain" />
                  ) : (
                    <><Upload size={16} className="mr-2 text-slate-500 group-hover:text-blue-400 transition-colors" /> Upload PNG/SVG</>
                  )}
                </button>
                {orgLogo && (
                  <button onClick={() => setOrgLogo(null)} className="w-full mt-2 text-xs text-red-400 hover:text-red-300 transition-colors">
                    Remove Logo
                  </button>
                )}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Primary Brand Color</label>
                <div className="flex space-x-3 items-center">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden border-2 border-slate-700 cursor-pointer shadow-lg shrink-0">
                    <input type="color" value={brandColor} onChange={(e) => setBrandColor(e.target.value)} className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer" />
                  </div>
                  <input type="text" value={brandColor.toUpperCase()} onChange={(e) => setBrandColor(e.target.value)} className="flex-1 bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none font-mono text-sm focus:border-purple-500" />
                </div>
              </div>
            </div>
          </div>
          <button onClick={() => simulateSave('rules', 'Brand settings saved.')} className="w-full py-2.5 mt-8 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-bold">Save Brand Configuration</button>
        </div>

        {/* Learning Rules */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between shadow-lg">
          <div>
            <h2 className="text-lg font-semibold text-slate-200 mb-6 flex items-center border-b border-slate-800 pb-4">
              <Sliders className="mr-2 text-blue-400" size={20} /> Learning Rules
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Passing Threshold (%)</label>
                <input type="number" defaultValue="85" className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 font-mono" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Remediation Policy</label>
                <select className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none focus:border-blue-500 text-sm">
                  <option>Auto-assign remedial modules</option>
                  <option>Notify Faculty only</option>
                  <option>Block progression until passed</option>
                </select>
              </div>
            </div>
          </div>
          <button onClick={() => simulateSave('rules', 'Learning rules updated globally.')} disabled={loaders.rules} className="w-full py-2.5 mt-8 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors text-sm font-bold flex justify-center items-center shadow-lg shadow-blue-500/20 disabled:bg-slate-800 disabled:shadow-none">
            {loaders.rules ? <Loader2 size={16} className="animate-spin" /> : 'Save Learning Rules'}
          </button>
        </div>

        {/* Security & Access */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between shadow-lg">
          <div>
            <h2 className="text-lg font-semibold text-slate-200 mb-6 flex items-center border-b border-slate-800 pb-4">
              <Globe className="mr-2 text-emerald-400" size={20} /> Domain Access
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">Whitelisted Email Domains</label>
                <textarea 
                  rows="4" 
                  defaultValue="@university.edu&#10;@student.university.edu"
                  className="w-full bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-4 py-3 outline-none resize-none text-sm font-mono focus:border-emerald-500 leading-relaxed" 
                  placeholder="One domain per line"
                ></textarea>
                <p className="text-xs text-slate-500 mt-2">Users with these domains can bypass manual approval during registration.</p>
              </div>
            </div>
          </div>
          <button onClick={() => simulateSave('domains', 'Domain whitelist synchronized.')} disabled={loaders.domains} className="w-full py-2.5 mt-8 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors text-sm font-bold flex justify-center items-center shadow-lg shadow-emerald-500/20 disabled:bg-slate-800 disabled:shadow-none">
            {loaders.domains ? <Loader2 size={16} className="animate-spin" /> : 'Update Whitelist'}
          </button>
        </div>
      </div>

      {/* ========================================== */}
      {/* CERTIFICATE & DEGREE TEMPLATES SECTION */}
      {/* ========================================== */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mt-8">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6 border-b border-slate-800 pb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-200 flex items-center">
              <FileBadge className="mr-2 text-amber-400" size={20} /> Certificate & Degree Templates
            </h2>
            <p className="text-sm text-slate-400 mt-1">Design the digital credentials automatically issued to students upon course or track completion.</p>
          </div>
          <button onClick={openCreateModal} className="px-5 py-2.5 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-sm font-bold transition-colors shadow-lg shadow-amber-500/20 flex items-center whitespace-nowrap">
            <Plus size={16} className="mr-2" /> Create Template
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map(template => (
            <div key={template.id} className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden group hover:border-slate-600 transition-all flex flex-col">
              {/* Template Preview Header */}
              <div className="h-24 relative flex items-center justify-center border-b border-slate-800 bg-cover bg-center" style={{ backgroundColor: template.color, backgroundImage: template.pattern ? `url(${template.pattern})` : 'none' }}>
                <LayoutTemplate size={32} className="text-white/30 relative z-10" />
                <span className="absolute top-2 right-2 bg-black/40 text-white/90 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider backdrop-blur-sm z-10">
                  {template.type}
                </span>
                {template.pattern && <div className="absolute inset-0 bg-black/30"></div>}
              </div>
              
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-slate-200 font-bold mb-3">{template.name}</h3>
                
                <div className="space-y-2 mb-4 flex-1">
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Dynamic Fields Included:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {template.fields.map(field => (
                      <span key={field} className="px-2 py-1 bg-slate-900 border border-slate-700 text-slate-300 rounded text-[10px] font-medium">
                        {field}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2 pt-4 border-t border-slate-800/50">
                  <button onClick={() => handleEditTemplate(template)} className="flex-1 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-bold transition-colors flex items-center justify-center">
                    <Edit2 size={12} className="mr-1.5" /> Edit
                  </button>
                  <button onClick={() => deleteTemplate(template.id)} className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded transition-colors tooltip" title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================== */}
      {/* TEMPLATE BUILDER MODAL */}
      {/* ========================================== */}
      {showTemplateModal && (
        <div className="fixed inset-0 bg-slate-950/90 flex items-center justify-center z-[60] backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-5xl shadow-2xl flex flex-col max-h-[90vh]">
            
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/95 shrink-0 rounded-t-2xl">
              <div>
                <h3 className="text-lg font-bold text-slate-100 flex items-center">
                  <LayoutTemplate className="mr-2 text-amber-400" /> 
                  {editingTemplate.id ? 'Edit Template' : 'Certificate Template Builder'}
                </h3>
              </div>
              <button onClick={() => setShowTemplateModal(false)} className="text-slate-400 hover:text-white p-1 bg-slate-800 rounded-full"><X size={20} /></button>
            </div>
            
            <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
              {/* Left Sidebar: Controls */}
              <div className="w-full lg:w-80 bg-slate-950 border-r border-slate-800 p-6 overflow-y-auto custom-scrollbar shrink-0">
                <form id="templateForm" onSubmit={handleSaveTemplate} className="space-y-6">
                  
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-slate-200 flex items-center"><Type size={16} className="mr-2 text-blue-400"/> Basic Info</h4>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Template Name</label>
                      <input type="text" value={editingTemplate.name} onChange={(e) => setEditingTemplate({...editingTemplate, name: e.target.value})} className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-amber-500 text-sm" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Credential Type</label>
                      <select value={editingTemplate.type} onChange={(e) => setEditingTemplate({...editingTemplate, type: e.target.value})} className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-3 py-2.5 outline-none focus:border-amber-500 text-sm">
                        <option>Certificate</option><option>Degree</option><option>Diploma</option><option>Award / Honors</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-800">
                    <h4 className="text-sm font-bold text-slate-200 flex items-center"><ImageIcon size={16} className="mr-2 text-purple-400"/> Styling</h4>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Primary Brand Color</label>
                      <div className="flex space-x-3 items-center">
                        <input type="color" value={editingTemplate.color} onChange={(e) => setEditingTemplate({...editingTemplate, color: e.target.value})} className="w-10 h-10 rounded cursor-pointer border-0 bg-transparent shrink-0" />
                        <input type="text" value={editingTemplate.color.toUpperCase()} onChange={(e) => setEditingTemplate({...editingTemplate, color: e.target.value})} className="flex-1 bg-slate-900 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none font-mono text-sm focus:border-amber-500" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1.5">Background Pattern (Optional)</label>
                      <input type="file" ref={patternInputRef} onChange={handlePatternUpload} className="hidden" accept="image/*" />
                      <button type="button" onClick={() => patternInputRef.current.click()} className="w-full py-2 bg-slate-900 border border-slate-700 border-dashed text-slate-400 rounded-lg text-xs font-medium hover:text-slate-200 hover:border-slate-500 transition-colors">
                        {editingTemplate.pattern ? 'Change Pattern PNG' : 'Upload Pattern PNG'}
                      </button>
                      {editingTemplate.pattern && (
                        <button type="button" onClick={() => setEditingTemplate({...editingTemplate, pattern: null})} className="w-full mt-2 text-xs text-red-400 hover:text-red-300">Remove Pattern</button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-slate-800">
                    <h4 className="text-sm font-bold text-slate-200 flex items-center"><CheckSquare size={16} className="mr-2 text-emerald-400"/> Dynamic Variables</h4>
                    <p className="text-[10px] text-slate-500 leading-relaxed mb-2">These fields will be auto-filled by the platform when the credential is issued to a student.</p>
                    
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" checked disabled className="w-4 h-4 rounded bg-slate-800 border-slate-600 text-amber-500 focus:ring-amber-500 opacity-50" />
                        <span className="text-sm text-slate-300 opacity-50">Student Name (Required)</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" checked disabled className="w-4 h-4 rounded bg-slate-800 border-slate-600 text-amber-500 focus:ring-amber-500 opacity-50" />
                        <span className="text-sm text-slate-300 opacity-50">Issue Date (Required)</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer group">
                        <input type="checkbox" checked={editingTemplate.includeCourseName} onChange={() => setEditingTemplate({...editingTemplate, includeCourseName: !editingTemplate.includeCourseName})} className="w-4 h-4 rounded bg-slate-900 border-slate-600 text-amber-500 focus:ring-amber-500 cursor-pointer" />
                        <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Course / Program Name</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer group">
                        <input type="checkbox" checked={editingTemplate.includeGPA} onChange={() => setEditingTemplate({...editingTemplate, includeGPA: !editingTemplate.includeGPA})} className="w-4 h-4 rounded bg-slate-900 border-slate-600 text-amber-500 focus:ring-amber-500 cursor-pointer" />
                        <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Final GPA / Score</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer group">
                        <input type="checkbox" checked={editingTemplate.includeSignatures} onChange={() => setEditingTemplate({...editingTemplate, includeSignatures: !editingTemplate.includeSignatures})} className="w-4 h-4 rounded bg-slate-900 border-slate-600 text-amber-500 focus:ring-amber-500 cursor-pointer" />
                        <span className="text-sm text-slate-300 group-hover:text-white transition-colors">Faculty Signatures</span>
                      </label>
                    </div>
                  </div>

                </form>
              </div>

              {/* Right Sidebar: Live Preview Area */}
              <div className="flex-1 bg-slate-950 p-4 md:p-8 flex items-center justify-center relative overflow-y-auto">
                <div className="absolute top-4 right-4 text-xs text-slate-500 font-mono font-bold uppercase tracking-widest opacity-50">Live Preview</div>
                
                {/* The Certificate Visualizer */}
                <div className="w-full max-w-2xl aspect-[1.414] bg-white rounded shadow-2xl relative flex flex-col items-center justify-center p-12 text-center overflow-hidden border-[16px]" style={{ borderColor: editingTemplate.color }}>
                  
                  {/* Background pattern overlay */}
                  {editingTemplate.pattern ? (
                    <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url(${editingTemplate.pattern})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                  ) : (
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  )}
                  
                  {/* Header */}
                  <div className="mb-6 relative z-10">
                    <h2 className="text-3xl font-serif text-slate-800 uppercase tracking-widest">{editingTemplate.type}</h2>
                    {orgLogo ? (
                      <img src={orgLogo} alt="Brand Logo" className="h-10 mt-3 mx-auto object-contain" />
                    ) : (
                      <p className="text-sm text-slate-500 mt-2 font-medium" style={{ color: brandColor }}>Proudly presented by Global University Network</p>
                    )}
                  </div>

                  {/* Body */}
                  <div className="mb-6 relative z-10">
                    <p className="text-sm text-slate-500 italic mb-2">This is to certify that</p>
                    <h1 className="text-4xl font-bold text-slate-900 font-serif border-b border-slate-300 pb-2 px-12 inline-block">
                      [Student Name]
                    </h1>
                  </div>

                  <div className="space-y-2 mb-12 relative z-10">
                    <p className="text-sm text-slate-500 italic">has successfully completed the requirements for</p>
                    {editingTemplate.includeCourseName ? (
                      <h3 className="text-xl font-bold text-slate-800">[Course / Program Title]</h3>
                    ) : (
                      <div className="h-7 border-b border-dashed border-slate-300 w-64 mx-auto opacity-50"></div>
                    )}
                    
                    {editingTemplate.includeGPA && (
                      <p className="text-sm text-slate-600 font-medium mt-2">Graduating with a GPA of <span className="font-bold text-slate-800">[X.XX]</span></p>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="absolute bottom-12 w-full px-16 flex justify-between items-end z-10">
                    <div className="text-left">
                      <p className="text-xs text-slate-500 mb-1">Issued On</p>
                      <p className="text-sm font-bold text-slate-800">[MM/DD/YYYY]</p>
                    </div>
                    
                    <div className="w-20 h-20 rounded-full flex items-center justify-center opacity-80 border-4 border-dashed" style={{ borderColor: editingTemplate.color, color: editingTemplate.color }}>
                      <Award size={32} />
                    </div>

                    {editingTemplate.includeSignatures ? (
                      <div className="text-right w-40">
                        <div className="h-8 border-b border-slate-800 mb-1 w-full" style={{ fontFamily: "'Brush Script MT', cursive", fontSize: '24px', color: editingTemplate.color }}>J. Doe</div>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Dean of Faculty</p>
                      </div>
                    ) : (
                      <div className="w-40"></div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 flex justify-end space-x-3 bg-slate-900 shrink-0 rounded-b-2xl">
              <button type="button" onClick={() => setShowTemplateModal(false)} className="px-5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors font-medium text-sm">Discard</button>
              <button type="submit" form="templateForm" disabled={loaders.template} className="px-6 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg transition-colors font-bold flex items-center shadow-lg shadow-amber-500/20 disabled:bg-slate-800 disabled:text-slate-500 min-w-[140px] justify-center text-sm">
                {loaders.template ? <Loader2 size={16} className="animate-spin" /> : 'Save Template'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}