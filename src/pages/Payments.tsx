import React, { useEffect, useState } from 'react';
import { 
  CreditCard, 
  Search, 
  Filter, 
  Download,
  CheckCircle2,
  Clock,
  XCircle,
  MoreVertical,
  X
} from 'lucide-react';
import { dataService } from '../services/dataService';

export default function Payments() {
  const [payments, setPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPayment, setNewPayment] = useState({
    childName: '',
    service: 'Bog\'cha to\'lovi',
    amount: 0,
    status: 'pending',
    date: new Date().toISOString().split('T')[0],
    provider: '-'
  });

  useEffect(() => {
    const unsubscribe = dataService.subscribe('payments', (data) => {
      setPayments(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    await dataService.add('payments', newPayment);
    setIsModalOpen(false);
    setNewPayment({
      childName: '',
      service: 'Bog\'cha to\'lovi',
      amount: 0,
      status: 'pending',
      date: new Date().toISOString().split('T')[0],
      provider: '-'
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">To'lovlar monitoringi</h2>
          <p className="text-slate-500">Bog'cha va to'garaklar uchun to'lovlar tarixi.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
        >
          <CreditCard size={20} />
          Yangi to'lov
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Bola ismi yoki tranzaksiya ID bo'yicha qidirish..." 
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
          />
        </div>
        <div className="flex items-center gap-2 w-full md:w-auto">
          <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all flex-1 md:flex-none justify-center">
            <Filter size={18} />
            Filtr
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all flex-1 md:flex-none justify-center">
            <Download size={18} />
            Eksport
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Bola ismi</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Xizmat turi</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Summa</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Sana</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tizim</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Holati</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">Yuklanmoqda...</td>
                </tr>
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">To'lovlar topilmadi.</td>
                </tr>
              ) : payments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-900">{payment.childName}</td>
                  <td className="px-6 py-4 text-slate-600 text-sm">{payment.service}</td>
                  <td className="px-6 py-4 font-bold text-slate-900">{Number(payment.amount).toLocaleString()} so'm</td>
                  <td className="px-6 py-4 text-slate-500 text-sm">{payment.date}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-xs font-bold px-2 py-1 rounded-lg",
                      payment.provider === 'Payme' ? "bg-cyan-50 text-cyan-600" : 
                      payment.provider === 'Click' ? "bg-blue-50 text-blue-600" : "text-slate-400"
                    )}>
                      {payment.provider}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {payment.status === 'paid' && <CheckCircle2 size={16} className="text-emerald-500" />}
                      {payment.status === 'pending' && <Clock size={16} className="text-amber-500" />}
                      {payment.status === 'cancelled' && <XCircle size={16} className="text-red-500" />}
                      <span className={cn(
                        "text-xs font-bold",
                        payment.status === 'paid' ? "text-emerald-600" : 
                        payment.status === 'pending' ? "text-amber-600" : "text-red-600"
                      )}>
                        {payment.status === 'paid' ? 'To\'langan' : 
                         payment.status === 'pending' ? 'Kutilmoqda' : 'Bekor qilingan'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Payment Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Yangi to'lov qo'shish</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full text-slate-400">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddPayment} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Bola ismi</label>
                <input 
                  required
                  type="text" 
                  value={newPayment.childName}
                  onChange={e => setNewPayment({...newPayment, childName: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  placeholder="Masalan: Aliyev Vali"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Xizmat turi</label>
                <select 
                  value={newPayment.service}
                  onChange={e => setNewPayment({...newPayment, service: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                >
                  <option>Bog'cha to'lovi</option>
                  <option>Ingliz tili</option>
                  <option>Shaxmat</option>
                  <option>Raqs</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Summa (so'm)</label>
                  <input 
                    required
                    type="number" 
                    value={newPayment.amount}
                    onChange={e => setNewPayment({...newPayment, amount: Number(e.target.value)})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">Sana</label>
                  <input 
                    required
                    type="date" 
                    value={newPayment.date}
                    onChange={e => setNewPayment({...newPayment, date: e.target.value})}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">To'lov tizimi</label>
                <select 
                  value={newPayment.provider}
                  onChange={e => setNewPayment({...newPayment, provider: e.target.value})}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                >
                  <option value="-">-</option>
                  <option value="Payme">Payme</option>
                  <option value="Click">Click</option>
                  <option value="Naqd">Naqd</option>
                </select>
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

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
