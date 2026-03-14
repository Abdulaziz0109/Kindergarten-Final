import React, { useEffect, useState } from 'react';
import { 
  Users, 
  School, 
  TrendingUp, 
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { dataService } from '../services/dataService';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon size={24} className="text-white" />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
        trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
      )}>
        {trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
        {trendValue}
      </div>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
  </div>
);

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalChildren: 0,
    totalClubs: 0,
    monthlyRevenue: 0,
    avgAttendance: 0
  });
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const children = await dataService.getAll('children');
      const clubs = await dataService.getAll('clubs');
      const payments = await dataService.getAll('payments');
      const attendance = await dataService.getAll('attendance');

      // Calculate stats
      const totalChildren = children.length;
      const totalClubs = clubs.length;
      
      const currentMonth = new Date().toISOString().substring(0, 7);
      const monthlyRevenue = payments
        .filter((p: any) => p.date.startsWith(currentMonth) && p.status === 'paid')
        .reduce((sum: number, p: any) => sum + Number(p.amount), 0);

      const totalAttendanceRecords = attendance.length;
      const presentRecords = attendance.filter((a: any) => a.status === 'present').length;
      const avgAttendance = totalAttendanceRecords > 0 
        ? Math.round((presentRecords / totalAttendanceRecords) * 100) 
        : 0;

      setStats({
        totalChildren,
        totalClubs,
        monthlyRevenue,
        avgAttendance
      });

      // Prepare chart data (last 6 days)
      const last6Days = Array.from({ length: 6 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (5 - i));
        return d.toISOString().split('T')[0];
      });

      const processedChartData = last6Days.map(date => {
        const dayAttendance = attendance.filter((a: any) => a.date === date);
        const dayPresent = dayAttendance.filter((a: any) => a.status === 'present').length;
        const rate = dayAttendance.length > 0 ? Math.round((dayPresent / dayAttendance.length) * 100) : 0;
        
        const dayRevenue = payments
          .filter((p: any) => p.date === date && p.status === 'paid')
          .reduce((sum: number, p: any) => sum + Number(p.amount), 0);

        const dayName = new Date(date).toLocaleDateString('uz-UZ', { weekday: 'short' });
        
        return {
          name: dayName,
          attendance: rate,
          revenue: dayRevenue / 1000 // In thousands for better display
        };
      });

      setChartData(processedChartData);
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Xush kelibsiz!</h2>
        <p className="text-slate-500">Bugungi MTT faoliyati bo'yicha qisqacha ma'lumotlar.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Jami bolalar" 
          value={stats.totalChildren.toLocaleString()} 
          icon={Users} 
          trend="up" 
          trendValue="+0%" 
          color="bg-blue-600"
        />
        <StatCard 
          title="To'garaklar" 
          value={stats.totalClubs.toLocaleString()} 
          icon={School} 
          trend="up" 
          trendValue="+0%" 
          color="bg-emerald-600"
        />
        <StatCard 
          title="Oylik tushum" 
          value={`${(stats.monthlyRevenue / 1000000).toFixed(1)}M`} 
          icon={TrendingUp} 
          trend="up" 
          trendValue="+0%" 
          color="bg-violet-600"
        />
        <StatCard 
          title="Davomat (o'rtacha)" 
          value={`${stats.avgAttendance}%`} 
          icon={AlertCircle} 
          trend="up" 
          trendValue="+0%" 
          color="bg-amber-600"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Haftalik davomat (%)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="attendance" fill="#059669" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Tushumlar dinamikasi (ming so'm)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#7c3aed" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
