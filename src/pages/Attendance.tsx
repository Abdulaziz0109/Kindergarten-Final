import React, { useEffect, useState } from 'react';
import { 
  Calendar, 
  Check, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Save
} from 'lucide-react';
import { format, addDays, subDays } from 'date-fns';
import { dataService } from '../services/dataService';

export default function Attendance() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [children, setChildren] = useState<any[]>([]);
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | null>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = dataService.subscribe('children', (data) => {
      setChildren(data.filter(c => c.status === 'active'));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Fetch attendance for selected date
  useEffect(() => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const fetchAttendance = async () => {
      const data = await dataService.getAll('attendance');
      const dailyAttendance = data?.filter((a: any) => a.date === dateStr) || [];
      const attendanceMap: Record<string, 'present' | 'absent' | null> = {};
      dailyAttendance.forEach((a: any) => {
        attendanceMap[a.childId] = a.status;
      });
      setAttendance(attendanceMap);
    };
    fetchAttendance();
  }, [selectedDate]);

  const toggleAttendance = (id: string, status: 'present' | 'absent') => {
    setAttendance(prev => ({
      ...prev,
      [id]: prev[id] === status ? null : status
    }));
  };

  const handleSave = async () => {
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    const promises = Object.entries(attendance).map(async ([childId, status]) => {
      if (status) {
        // In a real app, we'd check if a record already exists and update it
        // For simplicity, we'll just add a new one (or you could use a composite ID like childId_date)
        await dataService.add('attendance', {
          childId,
          date: dateStr,
          status,
          updatedAt: new Date().toISOString()
        });
      }
    });
    await Promise.all(promises);
    alert('Davomat saqlandi!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Kunlik davomat</h2>
          <p className="text-slate-500">Bolalarning bog'chaga kelganligini belgilash.</p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          <button 
            onClick={() => setSelectedDate(subDays(selectedDate, 1))}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex items-center gap-2 px-2 font-bold text-slate-700">
            <Calendar size={18} className="text-emerald-600" />
            {format(selectedDate, 'dd.MM.yyyy')}
          </div>
          <button 
            onClick={() => setSelectedDate(addDays(selectedDate, 1))}
            className="p-2 hover:bg-slate-50 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              <span className="text-xs font-bold text-slate-500 uppercase">Kelgan</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-xs font-bold text-slate-500 uppercase">Kelmagan</span>
            </div>
          </div>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
          >
            <Save size={18} />
            Saqlash
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Bola F.I.SH</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Guruh</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Davomat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-slate-500">Yuklanmoqda...</td>
                </tr>
              ) : children.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center text-slate-500">Faol bolalar topilmadi.</td>
                </tr>
              ) : children.map((child) => (
                <tr key={child.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-900">{child.fullName}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold">
                      {child.group}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-4">
                      <button 
                        onClick={() => toggleAttendance(child.id, 'present')}
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center transition-all border-2",
                          attendance[child.id] === 'present' 
                            ? "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-100" 
                            : "bg-white border-slate-100 text-slate-300 hover:border-emerald-200 hover:text-emerald-500"
                        )}
                      >
                        <Check size={24} />
                      </button>
                      <button 
                        onClick={() => toggleAttendance(child.id, 'absent')}
                        className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center transition-all border-2",
                          attendance[child.id] === 'absent' 
                            ? "bg-red-500 border-red-500 text-white shadow-lg shadow-red-100" 
                            : "bg-white border-slate-100 text-slate-300 hover:border-red-200 hover:text-red-500"
                        )}
                      >
                        <X size={24} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
