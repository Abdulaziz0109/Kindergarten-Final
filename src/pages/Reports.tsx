import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';
import { Download, FileText, Filter, Calendar } from 'lucide-react';

const attendanceData = [
  { month: 'Yan', rate: 82 },
  { month: 'Feb', rate: 85 },
  { month: 'Mar', rate: 88 },
  { month: 'Apr', rate: 90 },
  { month: 'May', rate: 92 },
  { month: 'Iyun', rate: 85 },
];

const paymentData = [
  { name: 'To\'langan', value: 75 },
  { name: 'Qarzdorlik', value: 20 },
  { name: 'Kutilmoqda', value: 5 },
];

const COLORS = ['#10b981', '#ef4444', '#f59e0b'];

export default function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Hisobotlar va Tahlil</h2>
          <p className="text-slate-500">MTT faoliyati bo'yicha chuqur tahliliy ma'lumotlar.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all">
            <Filter size={18} />
            Filtr
          </button>
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">
            <Download size={18} />
            Eksport (PDF)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance Trend */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Davomat dinamikasi (%)</h3>
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Calendar size={14} />
              Oxirgi 6 oy
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Line type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={4} dot={{r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 8}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">To'lovlar holati</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {paymentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Umumiy kutilayotgan:</span>
              <span className="font-bold text-slate-900">124.5M so'm</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Yig'ilgan:</span>
              <span className="font-bold text-emerald-600">93.4M so'm</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports List */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-900">Tayyor hisobotlar</h3>
        </div>
        <div className="divide-y divide-slate-50">
          {[
            { name: 'Fevral oyi yakuniy hisoboti', date: '01.03.2026', size: '2.4 MB', type: 'PDF' },
            { name: "O'qituvchilar faoliyati tahlili", date: '25.02.2026', size: '1.8 MB', type: 'XLSX' },
            { name: "Oziq-ovqat ta'minoti hisoboti", date: '20.02.2026', size: '3.1 MB', type: 'PDF' },
          ].map((report, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                  <FileText size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900">{report.name}</h4>
                  <p className="text-xs text-slate-500">{report.date} • {report.size}</p>
                </div>
              </div>
              <button className="text-emerald-600 font-bold text-sm hover:underline">Yuklab olish</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
