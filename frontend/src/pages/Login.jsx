import React, { useState } from 'react';
import { Mail, Lock, ArrowRight, ShieldCheck, KeyRound, Loader2, AlertTriangle } from 'lucide-react';

export default function Login({ onLogin }) {
  const [step, setStep] = useState(1); // 1: Email/Pass, 2: OTP
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const API_BASE_URL = 'http://localhost:8002/api';

  // --- Step 1: Send Credentials & Trigger OTP ---
  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login/send-otp/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setStep(2);
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      setError('Cannot connect to the server.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- Step 2: Verify OTP & Save Session ---
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login/verify-otp/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp })
      });
      
      const data = await response.json();
      
      if (response.ok && data.access) {
        // 1. Save security tokens
        localStorage.setItem('access_token', data.access);
        localStorage.setItem('refresh_token', data.refresh);
        
        // 2. Save user data to survive page refreshes
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // 3. Trigger login in App.jsx
        onLogin(data.user); 
      } else {
        setError(data.error || 'Invalid or expired OTP');
      }
    } catch (err) {
      setError('Cannot verify OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans text-slate-200">
      <div className="max-w-4xl w-full flex bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        
        {/* Left Side - Branding */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-900 to-purple-900 p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-black/20 z-0"></div>
          <div className="relative z-10">
            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center font-bold text-2xl text-white mb-6 backdrop-blur-sm border border-white/20">E</div>
            <h1 className="text-4xl font-bold text-white mb-4">EduVerse <br/>Control Plane</h1>
            <p className="text-blue-200 text-lg">Centralized organization management, AI oversight, and Web3 trust layer.</p>
          </div>
          <div className="relative z-10 flex items-center space-x-2 text-purple-200 text-sm">
            <ShieldCheck size={16} />
            <span>Secured by Enterprise OTP Authentication</span>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-[#0A0F1C]">
          <h2 className="text-2xl font-bold text-white mb-2">{step === 1 ? 'Welcome Back' : 'Two-Factor Auth'}</h2>
          <p className="text-slate-400 text-sm mb-8">
            {step === 1 ? 'Sign in to your Organization Admin account.' : `Enter the 6-digit code sent to ${email}`}
          </p>

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/50 rounded-lg flex items-start space-x-2 text-red-400 text-sm">
              <AlertTriangle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Form Content */}
          {step === 1 ? (
            <form onSubmit={handleCredentialsSubmit} className="space-y-5">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Work Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="email" 
                    autoComplete="username" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder="admin@university.edu" 
                    className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 transition-colors" 
                    required 
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="password" 
                    autoComplete="current-password" 
                    value={password} 
                    onChange={(e) => setPassword(e.target.value)} 
                    placeholder="••••••••" 
                    className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 transition-colors" 
                    required 
                  />
                </div>
              </div>
              <button type="submit" disabled={isLoading || !email || !password} className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium flex justify-center items-center space-x-2 disabled:bg-slate-700 disabled:text-slate-400">
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <><span>Sign In / Send OTP</span><ArrowRight size={18} /></>}
              </button>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-5">
              <div>
                <label className="block text-xs text-slate-400 mb-1">6-Digit Code</label>
                <div className="relative">
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input 
                    type="text" 
                    maxLength="6" 
                    autoComplete="one-time-code" 
                    value={otp} 
                    onChange={(e) => setOtp(e.target.value)} 
                    placeholder="123456" 
                    className="w-full bg-slate-900 border border-slate-700 text-slate-200 rounded-lg pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 text-center tracking-widest font-mono text-lg transition-colors" 
                    required 
                  />
                </div>
              </div>
              <button type="submit" disabled={isLoading || otp.length !== 6} className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors font-medium flex justify-center items-center space-x-2 disabled:bg-slate-700 disabled:text-slate-400">
                {isLoading ? <Loader2 size={18} className="animate-spin" /> : <span>Verify OTP & Login</span>}
              </button>
              <button type="button" onClick={() => {setStep(1); setOtp(''); setError('');}} className="w-full py-2 text-sm text-slate-400 hover:text-white transition-colors">
                Back to Email
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}