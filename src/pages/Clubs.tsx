import React, { useEffect, useState } from 'react';
import { 
  School, 
  Users, 
  Clock, 
  DollarSign,
  Plus,
  Edit2,
  Trash2,
  X
} from 'lucide-react';
import { dataService } from '../services/dataService';

export default function Clubs() {
  const [clubs, setClubs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClub, setNewClub] = useState({
    name: '',
    teacher: '',
    price: 0,
    capacity: 20,
    schedule: ''
  });

  useEffect(() => {
    const unsubscribe = dataService.subscribe('clubs', (data) => {
      setClubs(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddClub = async (e: React.FormEvent) => {
    e.preventDefault();
    await dataService.add('clubs', {
      ...newClub,
      students: 0 // Initial students count
    });
    setIsModalOpen(false);
    setNewClub({
      name: '',
      teacher: '',
      price: 0,
      capacity: 20,
      schedule: ''
    });
  };

  const handleDeleteClub = async (id: string) => {
    if (window.confirm('Haqiqatan ham o\'chirmoqchimisiz?')) {
      await dataService.delete('clubs', id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">To'garaklar</h2>
          <p className="text-slate-500">MTT qoshidagi qo'shimcha ta'lim to'garaklari.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
        >
          <Plus size={20} />
          Yangi to'garak
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500">Yuklanmoqda...</div>
      ) : clubs.length === 0 ? (
        <div className="text-center py-12 text-slate-500">To'garaklar mavjud emas.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {clubs.map((club) => (
            <div key={club.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-all">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                    <School size={24} />
                  </div>
                  <div className="flex gap-1">
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-blue-600 transition-all">
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => handleDeleteClub(club.id)}
                      className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-red-600 transition-all"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-1">{club.name}</h3>
                <p className="text-sm text-slate-500 mb-6">O'qituvchi: {club.teacher}</p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Users size={16} />
                      <span>O'quvchilar</span>
                    </div>
                    <span className="font-semibold text-slate-900">{club.students || 0} / {club.capacity}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full" 
                      style={{ width: `${((club.students || 0) / club.capacity) * 100}%` }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between text-sm pt-2">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock size={16} />
                      <span>Dars vaqti</span>
                    </div>
                    <span className="text-slate-900 font-medium">{club.schedule}</span>
                  </div>

                  <div className="flex items-center justify-between text-sm pt-2">
                    <div className="flex items-center gap-2 text-slate-500">
                      <DollarSign size={16} />
                      <span>Narxi</span>
                    </div>
                    <span className="text-emerald-600 font-bold">{Number(club.price).toLocaleString()} so'm</span>
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100">
                <button className="w-full py-2 text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
                  Batafsil ma'lumot
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Club Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Yangi to'garak qo'shish</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddClub} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">To'garak nomi</label>
                <input 
                  required
                  type="text" 
                  value={newClub.name}
                  onChange={e => setNewClub({...newClub, name: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="Masalan: Ingliz tili"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">O'qituvchi</label>
                <input 
                  required
                  type="text" 
                  value={newClub.teacher}
                  onChange={e => setNewClub({...newClub, teacher: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="F.I.SH"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Narxi (so'm)</label>
                  <input 
                    required
                    type="number" 
                    value={newClub.price}
                    onChange={e => setNewClub({...newClub, price: Number(e.target.value)})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Sig'imi</label>
                  <input 
                    required
                    type="number" 
                    value={newClub.capacity}
                    onChange={e => setNewClub({...newClub, capacity: Number(e.target.value)})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Dars jadvali</label>
                <input 
                  required
                  type="text" 
                  value={newClub.schedule}
                  onChange={e => setNewClub({...newClub, schedule: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="Dush, Chor, Jum 14:00"
                />
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
