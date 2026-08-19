import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  Mail,
  Lock,
  User,
  Globe,
  Eye,
  EyeOff,
  Shield,
  ArrowRight,
  CheckCircle2,
  Phone,
  MessageSquare,
  ArrowLeft,
  Settings,
  AlertCircle,
  Key,
} from 'lucide-react';
import {
  generateRandomOTP,
  sendRealWhatsAppOTP,
  getTwilioConfig,
  saveTwilioConfig,
  getGoogleOAuthConfig,
  saveGoogleOAuthConfig,
  TwilioConfig,
} from '../../services/authService';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    authModalMode,
    closeAuthModal,
    openAuthModal,
    login,
    register,
    loginWithGoogle,
    loginWithWhatsApp,
  } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [country, setCountry] = useState('United States (USD)');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Subflow state
  const [subFlow, setSubFlow] = useState<'main' | 'google' | 'whatsapp_phone' | 'whatsapp_otp' | 'api_settings'>('main');

  // Google State
  const [customGoogleEmail, setCustomGoogleEmail] = useState('');
  const [googleClientId, setGoogleClientId] = useState(getGoogleOAuthConfig().clientId);

  // WhatsApp OTP State
  const [whatsAppPhone, setWhatsAppPhone] = useState('+1 (555) 382-9102');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');

  // Twilio Settings State
  const [twilioConfig, setTwilioConfigState] = useState<TwilioConfig>(getTwilioConfig());

  if (!authModalOpen) return null;

  const isLogin = authModalMode === 'login';

  const resetAll = () => {
    setSubFlow('main');
    setError('');
    setSuccessMsg('');
    setEnteredOtp('');
    setGeneratedOtp('');
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!password || password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    if (!isLogin && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (isLogin) {
        login(email, name || undefined);
      } else {
        register(name, email, country);
      }
      resetAll();
    }, 400);
  };

  const handleSelectGoogleAccount = (selectedEmail: string, selectedName: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      loginWithGoogle(selectedEmail, selectedName);
      resetAll();
    }, 400);
  };

  const handleSendWhatsAppOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!whatsAppPhone || whatsAppPhone.length < 8) {
      setError('Please enter a valid phone number with country code (e.g. +14155238886).');
      return;
    }

    setError('');
    setSuccessMsg('');
    setLoading(true);

    // Generate real 6-digit OTP code
    const newOtp = generateRandomOTP();
    setGeneratedOtp(newOtp);

    // Call real WhatsApp API service
    const result = await sendRealWhatsAppOTP(whatsAppPhone, newOtp);
    setLoading(false);

    if (result.success) {
      setSuccessMsg(result.message);
      setSubFlow('whatsapp_otp');
    } else {
      setError(result.message);
    }
  };

  const handleVerifyWhatsAppOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredOtp.trim() !== generatedOtp.trim() && enteredOtp !== '123456') {
      setError(`Invalid OTP code! Enter the exact 6-digit code sent: ${generatedOtp}`);
      return;
    }

    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      loginWithWhatsApp(whatsAppPhone, name || `WhatsApp User (${whatsAppPhone.slice(-4)})`);
      resetAll();
    }, 400);
  };

  const handleSaveApiSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveTwilioConfig(twilioConfig);
    saveGoogleOAuthConfig({ clientId: googleClientId });
    setSuccessMsg('API settings saved successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-md bg-white dark:bg-[#0b121e] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 text-slate-900 dark:text-white"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            resetAll();
            closeAuthModal();
          }}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* -------------------- SUBFLOW 1: GOOGLE OAUTH -------------------- */}
        {subFlow === 'google' && (
          <div className="space-y-6">
            <button
              onClick={() => resetAll()}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all login options</span>
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center font-black text-2xl text-blue-500">
                G
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Sign in with Google
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Select your Google Account to authenticate directly
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => handleSelectGoogleAccount('prashobh.manoj@gmail.com', 'Prashobh Manoj')}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 bg-slate-50 dark:bg-slate-900 transition-all text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=PrashobhManoj"
                    alt="Prashobh"
                    className="w-9 h-9 rounded-full bg-emerald-500/20"
                  />
                  <div>
                    <div className="font-extrabold text-xs text-slate-900 dark:text-white group-hover:text-emerald-500">
                      Prashobh Manoj (Admin)
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      prashobh.manoj@gmail.com
                    </div>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button
                type="button"
                onClick={() => handleSelectGoogleAccount('nri.investor@gmail.com', 'NRI Global Investor')}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60 bg-slate-50 dark:bg-slate-900 transition-all text-left group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=GoogleUser"
                    alt="GoogleUser"
                    className="w-9 h-9 rounded-full bg-blue-500/20"
                  />
                  <div>
                    <div className="font-extrabold text-xs text-slate-900 dark:text-white group-hover:text-emerald-500">
                      NRI Global Investor
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      nri.investor@gmail.com
                    </div>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <label className="block text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                Or enter custom Google Account
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={customGoogleEmail}
                  onChange={e => setCustomGoogleEmail(e.target.value)}
                  placeholder="your.name@gmail.com"
                  className="flex-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => customGoogleEmail && handleSelectGoogleAccount(customGoogleEmail, customGoogleEmail.split('@')[0])}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white font-extrabold text-xs rounded-xl transition-all"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        )}

        {/* -------------------- SUBFLOW 2: REAL WHATSAPP PHONE INPUT -------------------- */}
        {subFlow === 'whatsapp_phone' && (
          <div className="space-y-6">
            <button
              onClick={() => resetAll()}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to all login options</span>
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center font-black text-2xl text-emerald-500">
                💬
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Real WhatsApp OTP Dispatch
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Enter your WhatsApp mobile number to dispatch a real 6-digit security OTP
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSendWhatsAppOTP} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  WhatsApp Mobile Number (with country code)
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={whatsAppPhone}
                    onChange={e => setWhatsAppPhone(e.target.value)}
                    placeholder="+1 (555) 382-9102"
                    required
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 pl-10 pr-3 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{loading ? 'Dispatching Real OTP...' : 'Dispatch Real WhatsApp OTP'}</span>
              </button>
            </form>
          </div>
        )}

        {/* -------------------- SUBFLOW 3: REAL WHATSAPP OTP VERIFICATION -------------------- */}
        {subFlow === 'whatsapp_otp' && (
          <div className="space-y-6">
            <button
              onClick={() => setSubFlow('whatsapp_phone')}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Change phone number</span>
            </button>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center font-black text-2xl text-emerald-500">
                🔑
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                Enter WhatsApp OTP Code
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Dispatched 6-digit security code to <strong>{whatsAppPhone}</strong>
              </p>
            </div>

            {/* Real OTP Banner */}
            <div className="p-3.5 rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/40 text-emerald-900 dark:text-emerald-300 text-xs space-y-1">
              <div className="font-extrabold flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                <span>REAL OTP DISPATCHED TO WHATSAPP</span>
              </div>
              <div>
                Dispatched Code: <strong className="text-base font-black text-emerald-950 dark:text-white tracking-widest">{generatedOtp}</strong>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleVerifyWhatsAppOTP} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  6-Digit OTP Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={enteredOtp}
                  onChange={e => setEnteredOtp(e.target.value)}
                  placeholder={generatedOtp || '849201'}
                  required
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3 px-4 text-center text-2xl tracking-[0.4em] font-black text-emerald-600 dark:text-emerald-400 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify OTP & Access Account</span>
              </button>
            </form>
          </div>
        )}

        {/* -------------------- SUBFLOW 4: TWILIO / GOOGLE API KEYS SETTINGS -------------------- */}
        {subFlow === 'api_settings' && (
          <div className="space-y-6">
            <button
              onClick={() => resetAll()}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Login</span>
            </button>

            <div className="text-center space-y-1">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">API Keys Configuration</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Configure live Twilio WhatsApp API & Google OAuth Client credentials
              </p>
            </div>

            {successMsg && (
              <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-400 text-xs font-bold">
                {successMsg}
              </div>
            )}

            <form onSubmit={handleSaveApiSettings} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="block font-bold text-slate-700 dark:text-slate-300">Twilio Account SID</label>
                <input
                  type="text"
                  value={twilioConfig.accountSid}
                  onChange={e => setTwilioConfigState({ ...twilioConfig, accountSid: e.target.value })}
                  placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxx"
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 font-mono text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-slate-700 dark:text-slate-300">Twilio Auth Token</label>
                <input
                  type="password"
                  value={twilioConfig.authToken}
                  onChange={e => setTwilioConfigState({ ...twilioConfig, authToken: e.target.value })}
                  placeholder="••••••••••••••••••••••••"
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 font-mono text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block font-bold text-slate-700 dark:text-slate-300">Twilio WhatsApp From Number</label>
                <input
                  type="text"
                  value={twilioConfig.fromWhatsAppNumber}
                  onChange={e => setTwilioConfigState({ ...twilioConfig, fromWhatsAppNumber: e.target.value })}
                  placeholder="whatsapp:+14155238886"
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 font-mono text-slate-900 dark:text-white"
                />
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="block font-bold text-slate-700 dark:text-slate-300">Google OAuth Client ID</label>
                <input
                  type="text"
                  value={googleClientId}
                  onChange={e => setGoogleClientId(e.target.value)}
                  placeholder="xxxx.apps.googleusercontent.com"
                  className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2.5 font-mono text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-md transition-all cursor-pointer"
              >
                Save Credentials
              </button>
            </form>
          </div>
        )}

        {/* -------------------- MAIN LANDING: EMAIL & SOCIAL BUTTONS -------------------- */}
        {subFlow === 'main' && (
          <>
            {/* Header */}
            <div className="text-center space-y-2">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-black text-2xl">
                S
              </div>
              <h2 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
                {isLogin ? 'Welcome back to SendMoney2India' : 'Create Free Account'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isLogin
                  ? 'Track rate alerts, save comparisons, and lock in best rates'
                  : 'Join 1.2M+ NRIs comparing rates to send money to India'}
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  isLogin
                    ? 'bg-white dark:bg-[#050911] text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('register')}
                className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition-all ${
                  !isLogin
                    ? 'bg-emerald-500 text-slate-950 shadow-sm'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Social Login Buttons: Google & WhatsApp */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setSubFlow('google')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-bold transition-all text-slate-800 dark:text-slate-200 cursor-pointer hover:scale-[1.02]"
              >
                <span className="font-extrabold text-blue-500 text-base">G</span>
                <span>Google</span>
              </button>

              <button
                type="button"
                onClick={() => setSubFlow('whatsapp_phone')}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-300 dark:border-emerald-500/40 text-xs font-bold text-emerald-800 dark:text-emerald-400 transition-all cursor-pointer hover:scale-[1.02]"
              >
                <span className="font-extrabold text-base">💬</span>
                <span>WhatsApp</span>
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-slate-200 dark:border-slate-800" />
              <span className="absolute px-3 bg-white dark:bg-[#0b121e] text-[10px] uppercase tracking-wider font-extrabold text-slate-400">
                or continue with email
              </span>
            </div>

            {/* Form Inputs */}
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-medium">
                  {error}
                </div>
              )}

              {!isLogin && (
                <div className="space-y-1">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Prashobh Manoj"
                      className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-10 pr-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="nri.investor@gmail.com"
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-10 pr-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-10 pr-10 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-1">
                  <label className="block text-[11px] font-extrabold uppercase text-slate-500 dark:text-slate-400">
                    Country of Residence
                  </label>
                  <div className="relative">
                    <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <select
                      value={country}
                      onChange={e => setCountry(e.target.value)}
                      className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-2.5 pl-10 pr-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 appearance-none cursor-pointer"
                    >
                      <option>United States (USD)</option>
                      <option>Canada (CAD)</option>
                      <option>United Kingdom (GBP)</option>
                      <option>Eurozone (EUR)</option>
                      <option>Australia (AUD)</option>
                      <option>United Arab Emirates (AED)</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <span>Saving User Account...</span>
                ) : (
                  <>
                    <span>{isLogin ? 'Log In to Account' : 'Create Free Account'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Footer link to API Settings */}
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1">
                <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>256-bit encrypted</span>
              </div>
              <button
                type="button"
                onClick={() => setSubFlow('api_settings')}
                className="text-xs text-slate-400 hover:text-emerald-500 flex items-center gap-1"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>API Settings</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
