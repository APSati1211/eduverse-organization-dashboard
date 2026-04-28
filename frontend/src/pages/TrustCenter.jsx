import React, { useState } from 'react';
import { ShieldCheck, Link as LinkIcon, AlertTriangle, X, CheckCircle2 } from 'lucide-react';

export default function TrustCenter() {
  const [showRevokeModal, setShowRevokeModal] = useState(false);
  const [notification, setNotification] = useState('');
  const [txHash, setTxHash] = useState('');
  
  const [logs, setLogs] = useState([
    { id: 1, recipient: 'Alex Smith', type: 'Python Mastery SBT', hash: '0xab4...12cd', color: 'blue', status: 'Active' },
    { id: 2, recipient: 'Maria Garcia', type: 'Hackathon Winner NFT', hash: '0x89f...b421', color: 'purple', status: 'Active' }
  ]);

  const showToast = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const handleRevoke = (e) => {
    e.preventDefault();
    if (!txHash) return;
    
    // Simulate updating the log
    setLogs(logs.map(log => log.hash.includes(txHash) ? { ...log, status: 'Revoked' } : log));
    setShowRevokeModal(false);
    setTxHash('');
    showToast(`Smart Contract Command Sent: Revoked Credential associated with ${txHash}`);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6 relative">
      {notification && (
        <div className="fixed top-8 right-8 bg-emerald-500/90 text-white px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 animate-fade-in z-50">
          <CheckCircle2 size={18} /><span>{notification}</span>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-1">Blockchain Trust Center</h1>
        <p className="text-slate-400 text-sm">Manage verifiable credentials, NFTs, and Soulbound Tokens (SBTs)</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Issuer Identity */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 lg:col-span-1">
          <h2 className="text-lg font-semibold text-slate-200 mb-4 flex items-center"><ShieldCheck className="mr-2 text-emerald-400" size={20} /> Issuer Identity</h2>
          <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 break-all text-xs text-slate-400 font-mono mb-4">
            Wallet: 0x71C...976F
          </div>
          <button 
            onClick={() => showToast('Opening Etherscan block explorer...')}
            className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg flex justify-center items-center space-x-2 transition-colors"
          >
            <LinkIcon size={16} /> <span>View on Explorer</span>
          </button>
        </div>

        {/* Credential Log */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 lg:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-slate-200">Recent Credential Log</h2>
            <button 
              onClick={() => setShowRevokeModal(true)}
              className="text-sm px-3 py-1.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded flex items-center transition-colors"
            >
              <AlertTriangle size={14} className="mr-1" /> Revocation Console
            </button>
          </div>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-slate-500 border-b border-slate-800">
                <th className="pb-2 font-medium">Recipient</th>
                <th className="pb-2 font-medium">Credential Type</th>
                <th className="pb-2 font-medium">Tx Hash</th>
                <th className="pb-2 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="text-slate-300 divide-y divide-slate-800/50">
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className={`py-3 ${log.status === 'Revoked' ? 'line-through text-slate-500' : ''}`}>{log.recipient}</td>
                  <td><span className={`px-2 py-1 bg-${log.color}-500/10 text-${log.color}-400 rounded text-xs`}>{log.type}</span></td>
                  <td className="font-mono text-xs text-slate-500">{log.hash}</td>
                  <td className="text-right">
                    {log.status === 'Active' 
                      ? <span className="text-emerald-400">Valid</span> 
                      : <span className="text-red-400 font-medium">Revoked</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Revocation Modal */}
      {showRevokeModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-red-400 flex items-center"><AlertTriangle className="mr-2" size={20}/> Revoke Credential</h3>
              <button onClick={() => setShowRevokeModal(false)} className="text-slate-400 hover:text-white"><X size={20} /></button>
            </div>
            <p className="text-sm text-slate-400 mb-4">This action burns the SBT/NFT on the blockchain. This cannot be undone.</p>
            <form onSubmit={handleRevoke} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Transaction Hash</label>
                <input 
                  type="text" 
                  value={txHash}
                  onChange={(e) => setTxHash(e.target.value)}
                  placeholder="e.g., 0xab4..." 
                  className="w-full bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-3 py-2 outline-none focus:border-red-500 font-mono text-sm" 
                  required 
                />
              </div>
              <button type="submit" className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors font-medium mt-4">
                Execute Revocation
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}