/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StatsCard } from "@/components/shared/StatsCard";
import { 
  TrendingUp, 
  BarChart3, 
  PieChart as PieChartIcon, 
  Target, 
  ChevronUp, 
  AlertTriangle,
  ArrowLeft,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Cell,
  Pie
} from 'recharts';

const RADIAL_DATA = [
  { name: 'القبول', value: 400, color: '#0f172a' },
  { name: 'الإيرادات', value: 300, color: '#4f46e5' },
  { name: 'العمليات', value: 300, color: '#f59e0b' },
  { name: 'الأكاديميا', value: 200, color: '#10b981' },
];

export default function ManagerDashboard() {
  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">نظرة استراتيجية (KPI)</h1>
          <p className="text-slate-500 font-bold text-lg">أداء مؤشرات القياس الرئيسية للمعهد والتحليلات التكتيكية.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-12 px-6">تحميل التحليلات</Button>
          <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
            <Activity className="ml-2 h-5 w-5" /> تحديث البيانات
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <StatsCard label="هامش التشغيل" value="٢٨.٤٪" change={4.2} trend="up" icon={Target} />
        <StatsCard label="استبقاء الطلاب" value="٩٤.١٪" change={1.2} trend="up" icon={BarChart3} />
        <StatsCard label="تحويل العملاء" value="١٢.٥٪" change={-2.1} trend="down" icon={TrendingUp} />
        <StatsCard label="المشاريع المعلقة" value="٨" change={2} trend="up" icon={AlertTriangle} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <Card className="rounded-[48px] border-none shadow-2xl shadow-indigo-100/30 overflow-hidden bg-white ring-1 ring-slate-100">
          <CardHeader className="p-10 pb-4">
            <CardTitle className="text-2xl font-black text-[#0f172a]">توقعات النمو المالي</CardTitle>
            <CardDescription className="text-slate-400 font-bold mt-1">تطور الإيرادات والمصاريف المتوقع للربع القادم.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px] p-10 pt-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={RADIAL_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 800 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 13, fontWeight: 800 }} />
                <Tooltip cursor={{ fill: 'rgba(79, 70, 229, 0.05)' }} contentStyle={{ borderRadius: '24px', border: 'none', shadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" fill="#4f46e5" radius={[16, 16, 0, 0]} barSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-[48px] border-none shadow-2xl shadow-indigo-100/30 overflow-hidden bg-white ring-1 ring-slate-100 flex flex-col">
          <CardHeader className="p-10 pb-4">
            <CardTitle className="text-2xl font-black text-[#0f172a]">توزيع الموارد التشغيلية</CardTitle>
            <CardDescription className="text-slate-400 font-bold mt-1">كيفية توزيع الميزانية والموارد عبر الأقسام.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 p-10 pt-0 flex flex-col items-center justify-center">
             <div className="h-[280px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={RADIAL_DATA}
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={8}
                      dataKey="value"
                    >
                      {RADIAL_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                   <p className="text-4xl font-black text-[#0f172a]">١.٢مليون</p>
                   <p className="text-sm font-bold text-slate-400">إجمالي الميزانية</p>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-6 w-full mt-10">
               {RADIAL_DATA.map((item) => (
                 <div key={item.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-3xl">
                   <div className="flex items-center gap-3">
                     <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                     <span className="text-sm font-black text-slate-700">{item.name}</span>
                   </div>
                   <span className="text-sm font-black text-slate-400">{((item.value/1200)*100).toFixed(0)}%</span>
                 </div>
               ))}
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
