import React, { useEffect, useState } from 'react';
import { LogOut, } from 'lucide-react';

export default function Logout({ onLogoutConfirm }) {
  const [isCancelled, setIsCancelled] = useState(false);

  useEffect(() => {
    if (isCancelled) return;
    const timer = setTimeout(() => {
      onLogoutConfirm();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onLogoutConfirm, isCancelled]);

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center space-y-4 relative">
      <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-4">
        <LogOut size={32} />
      </div>
      <h1 className="text-3xl font-bold text-slate-100">
        {isCancelled ? 'Logout Cancelled' : 'Signing Out...'}
      </h1>
      <p className="text-slate-400 max-w-sm">
        {isCancelled 
          ? 'You are still securely logged in. Select a module from the sidebar to continue.' 
          : 'Securely clearing your session and biometric tokens from this device.'}
      </p>
      
      {!isCancelled && (
        <>
          {/* Loading Bar */}
          <div className="w-64 h-1 bg-slate-800 rounded-full mt-6 overflow-hidden">
            <div className="h-full bg-blue-500 animate-[pulse_1s_ease-in-out_infinite]" style={{ width: '100%' }}></div>
          </div>
          
          <div className="flex space-x-4 mt-8">
            <button 
              onClick={() => setIsCancelled(true)} 
              className="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={onLogoutConfirm} 
              className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors shadow-lg shadow-red-500/20"
            >
              Sign Out Now
            </button>
          </div>
        </>
      )}
    </div>
  );
}