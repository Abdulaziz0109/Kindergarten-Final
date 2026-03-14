import React from 'react';
import { 
  BrainCircuit, 
  Sparkles, 
  AlertTriangle, 
  Lightbulb,
  RefreshCw,
  TrendingUp,
  ShieldAlert
} from 'lucide-react';
import { analyzeAttendance, analyzePayments } from '../services/geminiService';
import { dataService } from '../services/dataService';

export default function AIAnalytics() {
  const [loading, setLoading] = React.useState(false);
  const [attendanceInsight, setAttendanceInsight] = React.useState<string | null>(null);
  const [paymentInsight, setPaymentInsight] = React.useState<string | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    try {
      // Fetch real data for analysis
      const attendanceData = await dataService.getAll('attendance');
      const paymentsData = await dataService.getAll('payments');
      
      // Process attendance data for AI (group by date)
      const attendanceByDate = attendanceData.reduce((acc: any, curr: any) => {
        const date = curr.date;
        if (!acc[date]) acc[date] = { present: 0, total: 0 };
        acc[date].total += 1;
        if (curr.status === 'present') acc[date].present += 1;
        return acc;
      }, {});

      const processedAttendance = Object.keys(attendanceByDate).map(date => ({
        date,
        rate: Math.round((attendanceByDate[date].present / attendanceByDate[date].total) * 100)
      })).sort((a, b) => a.date.localeCompare(b.date)).slice(-7); // Last 7 days

      // Process payments data for AI (group by month)
      const paymentsByMonth = paymentsData.reduce((acc: any, curr: any) => {
        const month = curr.date.substring(0, 7); // YYYY-MM
        if (!acc[month]) acc[month] = { total: 0, pending: 0 };
        acc[month].total += Number(curr.amount);
        if (curr.status === 'pending') acc[month].pending += Number(curr.amount);
        return acc;
      }, {});

      const processedPayments = Object.keys(paymentsByMonth).map(month => ({
        month,
        total: paymentsByMonth[month].total,
        pending: paymentsByMonth[month].pending
      })).sort((a, b) => a.month.localeCompare(b.month));

      const [attRes, payRes] = await Promise.all([
        analyzeAttendance(processedAttendance.length > 0 ? processedAttendance : [{ date: '2024-03-10', rate: 85 }]),
        analyzePayments(processedPayments.length > 0 ? processedPayments : [{ month: '2024-03', total: 0, pending: 0 }])
      ]);

      setAttendanceInsight(attRes || "Tahlil natijasi topilmadi.");
      setPaymentInsight(payRes || "Tahlil natijasi topilmadi.");
    } catch (error) {
      console.error("AI Analysis error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
            <BrainCircuit className="text-violet-600" size={32} />
            AI Intellektual Tahlil
          </h2>
          <p className="text-slate-500">Sun'iy intellekt yordamida MTT faoliyatini chuqur tahlil qilish.</p>
        </div>
        <button 
          onClick={handleAnalyze}
          disabled={loading}
          className="flex items-center gap-2 bg-violet-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-violet-700 transition-all shadow-lg shadow-violet-100 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="animate-spin" size={20} /> : <Sparkles size={20} />}
          Tahlilni boshlash
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Attendance Insights */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 bg-emerald-50/30 flex items-center gap-3">
            <TrendingUp className="text-emerald-600" size={24} />
            <h3 className="text-lg font-bold text-slate-900">Davomat tahlili</h3>
          </div>
          <div className="p-8 flex-1">
            {attendanceInsight ? (
              <div className="prose prose-slate max-w-none">
                <div className="flex items-start gap-3 mb-4 text-emerald-700 bg-emerald-50 p-4 rounded-xl border border-emerald-100">
                  <Lightbulb size={20} className="mt-1 shrink-0" />
                  <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{attendanceInsight}</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                <BrainCircuit size={48} className="mb-4 opacity-20" />
                <p>Tahlil natijalari bu yerda ko'rinadi</p>
              </div>
            )}
          </div>
        </div>

        {/* Payment Insights */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-100 bg-amber-50/30 flex items-center gap-3">
            <ShieldAlert className="text-amber-600" size={24} />
            <h3 className="text-lg font-bold text-slate-900">Moliyaviy xavflar tahlili</h3>
          </div>
          <div className="p-8 flex-1">
            {paymentInsight ? (
              <div className="prose prose-slate max-w-none">
                <div className="flex items-start gap-3 mb-4 text-amber-700 bg-amber-50 p-4 rounded-xl border border-amber-100">
                  <AlertTriangle size={20} className="mt-1 shrink-0" />
                  <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{paymentInsight}</p>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                <BrainCircuit size={48} className="mb-4 opacity-20" />
                <p>Tahlil natijalari bu yerda ko'rinadi</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Recommendations Banner */}
      <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-violet-100 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-2xl font-bold mb-2">AI Bashoratlar</h3>
          <p className="text-violet-100 mb-6">Kelgusi oy uchun kutilayotgan davomat va tushumlar prognozi tayyor. Batafsil hisobotni yuklab oling.</p>
          <button className="bg-white text-violet-600 px-6 py-2.5 rounded-xl font-bold hover:bg-violet-50 transition-all">
            Hisobotni ko'rish
          </button>
        </div>
        <Sparkles className="absolute right-8 top-1/2 -translate-y-1/2 text-white/10 w-64 h-64 -rotate-12" />
      </div>
    </div>
  );
}
