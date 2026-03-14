import React from 'react';
import { School, LogIn } from 'lucide-react';
import { signInWithGoogle } from '../firebase';

export default function Login() {
  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-slate-200 border border-slate-100 p-8 text-center">
        <div className="w-20 h-20 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-100 mx-auto mb-8">
          <School className="text-white" size={40} />
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900 mb-2">SmartDMTT</h1>
        <p className="text-slate-500 mb-10">Maktabgacha ta'lim tashkilotlarini boshqarishning aqlli tizimi</p>

        <button 
          onClick={handleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white border-2 border-slate-100 py-4 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 hover:border-emerald-500 transition-all group"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-6 h-6" />
          Google orqali kirish
          <LogIn size={20} className="text-slate-400 group-hover:text-emerald-600" />
        </button>

        <p className="mt-8 text-xs text-slate-400">
          Tizimga kirish orqali siz foydalanish shartlariga rozilik bildirasiz.
        </p>
      </div>
    </div>
  );
}
