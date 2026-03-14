import React from 'react';
import { 
  User, 
  Bell, 
  Lock, 
  Globe, 
  Shield, 
  LogOut,
  Camera,
  ChevronRight
} from 'lucide-react';
import { useAuth } from '../AuthContext';
import { logout } from '../firebase';

const SettingItem = ({ icon: Icon, title, description, action }: any) => (
  <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors cursor-pointer group">
    <div className="flex items-center gap-4">
      <div className="p-2.5 bg-slate-100 rounded-xl text-slate-500 group-hover:bg-white group-hover:text-emerald-600 transition-all">
        <Icon size={20} />
      </div>
      <div>
        <h4 className="font-semibold text-slate-900">{title}</h4>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </div>
    <ChevronRight size={18} className="text-slate-300 group-hover:text-slate-500 transition-all" />
  </div>
);

export default function Settings() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Sozlamalar</h2>
        <p className="text-slate-500">Profil va tizim sozlamalarini boshqarish.</p>
      </div>

      {/* Profile Section */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 bg-gradient-to-r from-emerald-600 to-teal-600 relative">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md border-4 border-white/30 flex items-center justify-center text-3xl font-bold text-white overflow-hidden">
                {user?.photoURL ? (
                  <img src={user.photoURL} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  user?.displayName?.charAt(0) || 'U'
                )}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-lg text-emerald-600 hover:scale-110 transition-transform">
                <Camera size={16} />
              </button>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold text-white">{user?.displayName || 'Foydalanuvchi'}</h3>
              <p className="text-emerald-50 font-medium opacity-80">{user?.email}</p>
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white uppercase tracking-wider">
                <Shield size={12} />
                Administrator
              </div>
            </div>
          </div>
        </div>
        
        <div className="divide-y divide-slate-50">
          <SettingItem 
            icon={User} 
            title="Shaxsiy ma'lumotlar" 
            description="Ism, familiya va bog'lanish ma'lumotlarini tahrirlash"
          />
          <SettingItem 
            icon={Bell} 
            title="Bildirishnomalar" 
            description="Tizim xabarlari va ogohlantirishlarni sozlash"
          />
          <SettingItem 
            icon={Lock} 
            title="Xavfsizlik" 
            description="Parolni o'zgartirish va 2-bosqichli himoya"
          />
        </div>
      </div>

      {/* App Settings */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Tizim sozlamalari</h3>
        </div>
        <div className="divide-y divide-slate-50">
          <SettingItem 
            icon={Globe} 
            title="Til (Language)" 
            description="O'zbek tili (Lotin)"
          />
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-slate-100 rounded-xl text-slate-500">
                <Shield size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">Ma'lumotlar maxfiyligi</h4>
                <p className="text-xs text-slate-500">Tizim ma'lumotlarini himoya qilish siyosati</p>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold uppercase">
              Himoyalangan
            </div>
          </div>
        </div>
      </div>

      {/* Logout */}
      <button 
        onClick={() => logout()}
        className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-all"
      >
        <LogOut size={20} />
        Tizimdan chiqish
      </button>

      <div className="text-center text-slate-400 text-xs">
        SmartDMTT v1.0.4 • Barcha huquqlar himoyalangan
      </div>
    </div>
  );
}
