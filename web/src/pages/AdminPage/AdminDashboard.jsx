import React, { useState, useEffect } from 'react';
import { 
  Users, UserCheck, Clock, ShieldAlert, GraduationCap, ArrowLeft 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';
import { dashboardApi, candidatesApi } from '../../services/api';
import { useLanguage } from '../../contexts/LanguageContext';

const CHART_PALETTE = ['#e5002a', '#0ea5e9', '#10b981', '#fbbf24', '#a855f7', '#8b5cf6'];

export default function AdminDashboard() {
  const { t } = useLanguage();
  const [stats, setStats] = useState(null);
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    dashboardApi.getStats().then(setStats).catch(console.error);
    candidatesApi.getAll().then(data => setCandidates(data.reverse())).catch(console.error);
  }, []);

  // Chart 2: Cơ cấu học sinh theo khu vực (static - no backend data for this)
  const cohortChartData = [
    { name: 'TP.HCM', value: 340 },
    { name: 'Hà Nội', value: 120 },
    { name: 'Đà Nẵng', value: 85 },
    { name: 'Quốc tế', value: 45 },
    { name: 'Khác', value: 60 },
  ];

  // Chart 3: Xu hướng nộp hồ sơ (Area Chart)
  const timelineChartData = [
    { date: 'Tháng 1', 'Hồ sơ mới': 45 },
    { date: 'Tháng 2', 'Hồ sơ mới': 80 },
    { date: 'Tháng 3', 'Hồ sơ mới': 150 },
    { date: 'Tháng 4', 'Hồ sơ mới': 280 },
    { date: 'Tháng 5', 'Hồ sơ mới': 420 },
    { date: 'Tháng 6', 'Hồ sơ mới': stats?.totalCandidates ?? 510 },
  ];

  const programChartData = stats?.candidatesByProgram ?? [];
  const pieData = stats?.candidatesByStatus ?? [];

  return (
    <div className="max-w-7xl mx-auto w-full">
        
        <header className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">{t('admin.title')}</h2>
          <p className="text-gray-500 mt-1 text-sm lg:text-base font-vlg-grotesk">{t('admin.subtitle')}</p>
        </header>

        {/* Grid of Key Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-500 rounded-xl">
              <UserCheck size={24} />
            </div>
            <div>
              <span className="text-xs font-medium text-gray-500 font-vlg-grotesk uppercase tracking-wider">{t('admin.approved')}</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats?.approvedCandidates ?? '—'} <span className="text-sm font-normal text-gray-500">{t('admin.hs')}</span></h3>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
            <div className="p-3 bg-red-50 text-vgs-red rounded-xl">
              <ShieldAlert size={24} />
            </div>
            <div>
              <span className="text-xs font-medium text-gray-500 font-vlg-grotesk uppercase tracking-wider">{t('admin.waiting')}</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats?.pendingCandidates ?? '—'} <span className="text-sm font-normal text-gray-500">{t('admin.hs')}</span></h3>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-500 rounded-xl">
              <GraduationCap size={24} />
            </div>
            <div>
              <span className="text-xs font-medium text-gray-500 font-vlg-grotesk uppercase tracking-wider">Chương trình đào tạo</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats?.totalCourses ?? '—'} <span className="text-sm font-normal text-gray-500">CT</span></h3>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-500 rounded-xl">
              <Clock size={24} />
            </div>
            <div>
              <span className="text-xs font-medium text-gray-500 font-vlg-grotesk uppercase tracking-wider">Tin tức đã xuất bản</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-1">{stats?.publishedNews ?? '—'}<span className="text-sm font-normal text-gray-500 ml-1">bài</span></h3>
            </div>
          </div>

        </div>

        {/* Charts Grid - Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          
          {/* Chart 1: Course Class stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-base font-bold text-gray-900 mb-6 font-vlg-sans">Tình trạng đăng ký theo Chương trình</h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer>
                <BarChart data={programChartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e5002a" stopOpacity={1}/>
                      <stop offset="100%" stopColor="#800018" stopOpacity={1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    itemStyle={{ fontWeight: 600 }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '13px' }} />
                  <Bar dataKey="Đã đăng ký" fill="url(#colorBar)" radius={[6, 6, 0, 0]} barSize={40} />
                  <Bar dataKey="Chỉ tiêu" fill="#e2e8f0" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Timeline Area Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-base font-bold text-gray-900 mb-6 font-vlg-sans">Xu hướng nộp hồ sơ năm 2026</h3>
            <div className="w-full h-[300px]">
              <ResponsiveContainer>
                <AreaChart data={timelineChartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRegs" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                    itemStyle={{ fontWeight: 600, color: '#0ea5e9' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="Hồ sơ mới" 
                    stroke="#0ea5e9" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorRegs)" 
                    activeDot={{ r: 6, fill: '#0ea5e9', stroke: '#fff', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Charts Grid - Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Chart 2: Cohorts Pie Chart */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-base font-bold text-gray-900 mb-6 font-vlg-sans">Cơ cấu thí sinh theo khu vực</h3>
            <div className="w-full h-[240px] flex flex-col sm:flex-row items-center justify-around gap-6">
              <div className="w-full sm:w-1/2 h-[200px] sm:h-full">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={cohortChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {cohortChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={CHART_PALETTE[index % CHART_PALETTE.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col gap-3 w-full sm:w-1/2">
                {cohortChartData.map((item, idx) => (
                  <div key={item.name} className="flex items-center gap-2 text-[13px] font-vlg-grotesk">
                    <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: CHART_PALETTE[idx % CHART_PALETTE.length] }} />
                    <span className="font-semibold text-gray-800 w-20">{item.name}:</span>
                    <span className="text-gray-500">{item.value} hồ sơ</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* System activity log */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-base font-bold text-gray-900 mb-6 font-vlg-sans">Nhật ký nộp hồ sơ gần đây</h3>
            <div className="flex flex-col gap-3 h-[240px] overflow-y-auto pr-2 custom-scrollbar">
              {candidates.slice(0, 10).map((c, i) => (
                <div key={i} className={`p-3 bg-gray-50 rounded-lg border-l-4 text-sm font-vlg-grotesk ${c.status === 'Approved' ? 'border-emerald-500' : c.status === 'Rejected' ? 'border-red-500' : 'border-amber-500'}`}>
                  <div className="flex justify-between items-center font-semibold text-gray-800">
                    <span>{c.name}</span>
                    <span className="text-xs font-normal text-gray-400">
                      {c.date}
                    </span>
                  </div>
                  <div className="text-gray-500 mt-1 text-[13px]">
                    {c.status === 'Approved' ? (
                      <span className="text-emerald-600 font-medium">Đã duyệt trúng tuyển</span>
                    ) : c.status === 'Rejected' ? (
                      <span className="text-red-600 font-medium">Không đạt</span>
                    ) : (
                      <span className="text-amber-600 font-medium">Đang chờ xét duyệt</span>
                    )} 
                    {' - '}{c.program || 'Chương trình'}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}} />
    </div>
  );
}
