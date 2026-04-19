/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MOCK_DASHBOARD_STATS, MOCK_TEACHERS } from '@/lib/mockData';
import { StatsCard } from '@/components/shared/StatsCard';
import { DataTable } from '@/components/shared/DataTable';
import { 
  Users, 
  DollarSign, 
  GraduationCap, 
  BookOpen, 
  TrendingUp,
  Activity,
  ArrowUpLeft,
  MoreVertical,
  Plus
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';
import { Badge } from "@/components/ui/badge";

const revenueData = [
  { name: 'يناير', total: 1500 },
  { name: 'فبراير', total: 2300 },
  { name: 'مارس', total: 2100 },
  { name: 'أبريل', total: 3800 },
  { name: 'مايو', total: 3200 },
  { name: 'يونيو', total: 4500 },
];

export default function AdminDashboard() {
  const icons = [DollarSign, Users, GraduationCap, BookOpen];

  const teacherColumns = [
    { 
      key: 'name', 
      label: 'المدرس', 
      render: (row: any) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-sm font-black text-[#0f172a]">
            {row.name.charAt(0)}
          </div>
          <div>
            <p className="font-black text-slate-900 leading-none mb-1">{row.name}</p>
            <p className="text-[10px] font-bold text-slate-400">{row.subject}</p>
          </div>
        </div>
      )
    },
    { key: 'sessions', label: 'الجلسات' },
    { 
      key: 'rating', 
      label: 'التقييم', 
      render: (row: any) => (
        <Badge variant="secondary" className="bg-amber-50 text-amber-600 border-none font-black px-3 py-1 rounded-full">
          ⭐ {row.rating}
        </Badge>
      )
    },
    { 
      key: 'actions', 
      label: '', 
      render: () => (
        <Button variant="ghost" size="icon" className="rounded-xl hover:bg-slate-50">
          <MoreVertical size={16} />
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">لوحة التحكم الإدارية</h1>
          <p className="text-slate-500 font-bold text-lg">مرحباً بك مجدداً، أداء المعهد مستقر وينمو بشكل ملحوظ.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-12 px-6 hover:bg-slate-50">تحميل التقرير</Button>
          <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100 hover:shadow-2xl transition-all">
            <Plus className="ml-2 h-5 w-5" /> قبول جديد
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {MOCK_DASHBOARD_STATS.admin.map((stat, i) => (
          <StatsCard 
            key={stat.label} 
            label={stat.label}
            value={stat.value}
            change={stat.change}
            trend={stat.trend as any}
            icon={icons[i]} 
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <Card className="lg:col-span-2 border-none shadow-2xl shadow-indigo-50/50 rounded-[48px] overflow-hidden bg-white ring-1 ring-slate-100">
          <CardHeader className="p-10 pb-0">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-black text-[#0f172a]">تدفق الإيرادات</CardTitle>
                <CardDescription className="text-slate-400 font-bold mt-1">النمو المالي خلال الـ ٦ أشهر الماضية</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="text-amber-600 font-black hover:bg-amber-50 rounded-xl">التفاصيل <ArrowUpLeft className="mr-2 h-4 w-4" /></Button>
            </div>
          </CardHeader>
          <CardContent className="p-10 pt-0">
            <div className="h-[380px] w-full mt-10">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 800 }} 
                    dy={15}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 800 }} 
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', fontWeight: 800 }}
                  />
                  <Area type="monotone" dataKey="total" stroke="#f59e0b" strokeWidth={5} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-2xl shadow-indigo-50/50 rounded-[48px] overflow-hidden bg-[#0f172a] text-white">
          <CardHeader className="p-10 pb-6">
            <CardTitle className="text-2xl font-black flex items-center gap-3">
              <Activity className="text-amber-500" /> النشاط الأخير
            </CardTitle>
            <CardDescription className="text-slate-400 font-bold mt-1">آخر العمليات التي تمت في النظام</CardDescription>
          </CardHeader>
          <CardContent className="p-10 pt-0 space-y-8">
            {[
              { text: 'تسجيل ٥ طلاب جدد في الصف العاشر', time: 'منذ ١٠ دقائق', icon: GraduationCap },
              { text: 'تم دفع فاتورة بقيمة $١,٥٠٠', time: 'منذ ساعة', icon: DollarSign },
              { text: 'إضافة مدرس جديد لقسم اللغات', time: 'منذ ساعتين', icon: Users },
              { text: 'تحديث المنهج الدراسي الأكاديمي', time: 'منذ ٥ ساعات', icon: BookOpen },
            ].map((activity, i) => (
              <div key={i} className="flex gap-5 group cursor-pointer">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-amber-500 group-hover:text-[#0f172a] transition-all duration-300 shadow-xl shadow-black/20">
                  <activity.icon size={20} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-sm font-black text-white group-hover:text-amber-500 transition-colors leading-tight">{activity.text}</p>
                  <p className="text-[11px] text-white/30 mt-1 font-bold italic tracking-wider uppercase">{activity.time}</p>
                </div>
              </div>
            ))}
            <Button className="w-full mt-6 bg-white/5 hover:bg-white/10 rounded-2xl h-14 font-black border border-white/10 no-underline shadow-lg">مشاهدة جميع السجلات</Button>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black text-[#0f172a] tracking-tight">أعضاء هيئة التدريس المتميزين</h2>
          <Button variant="ghost" className="text-amber-600 font-black px-6 hover:bg-amber-50 rounded-xl border border-amber-100">عرض الكل</Button>
        </div>
        <DataTable 
          columns={teacherColumns} 
          data={MOCK_TEACHERS} 
        />
      </div>
    </div>
  );
}
