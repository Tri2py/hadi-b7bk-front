/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StatsCard } from "@/components/shared/StatsCard";
import { cn } from "@/lib/utils";
import { 
  BookOpen, 
  Users, 
  Target, 
  Clock, 
  Calendar as CalendarIcon,
  Video,
  ClipboardList,
  ChevronLeft,
  MoreHorizontal,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "motion/react";

const SCHEDULE = [
  { time: '٠٩:٠٠ ص', subject: 'الرياضيات المتقدمة', class: 'الصف العاشر - أ', type: 'محاضرة', color: 'bg-indigo-500' },
  { time: '١١:٠٠ ص', subject: 'حساب التفاضل والتكامل', class: 'الصف الثاني عشر - ج', type: 'مختبر', color: 'bg-blue-500' },
  { time: '٠٢:٠٠ م', subject: 'الجبر الخطي', class: 'الصف الحادي عشر - ب', type: 'ندوة', color: 'bg-amber-500' },
];

export default function TeacherDashboard() {
  const stats = [
    { label: 'حصص اليوم', value: '٤', change: 0, trend: 'neutral' as const, icon: BookOpen },
    { label: 'إجمالي الطلاب', value: '١٦٢', change: 12, trend: 'up' as const, icon: Users },
    { label: 'واجبات معلقة', value: '٢٨', change: -5, trend: 'down' as const, icon: ClipboardList },
    { label: 'تقييم المعلم', value: '٤.٩', change: 0.1, trend: 'up' as const, icon: Target },
  ];

  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">مركز الهيئة التدريسية</h1>
          <p className="text-slate-500 font-bold text-lg">صباح الخير، د. روبرت. إليك نظرة سريعة على جدولك وطلابك اليوم.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1 p-1 bg-white border border-slate-100 rounded-[20px] shadow-sm">
            <Button variant="ghost" className="rounded-xl px-6 py-2 font-black bg-slate-50 text-[#0f172a]">اليوم</Button>
            <Button variant="ghost" className="rounded-xl px-6 py-2 font-bold text-slate-400">الأسبوع</Button>
          </div>
          <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
            <Plus className="ml-2 h-5 w-5" /> إضافة ملاحظة
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <StatsCard key={stat.label} label={stat.label} value={stat.value} change={stat.change} trend={stat.trend} icon={stat.icon} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <Card className="lg:col-span-2 rounded-[48px] border-none shadow-2xl shadow-indigo-100/30 overflow-hidden bg-white ring-1 ring-slate-100">
          <CardHeader className="p-10 pb-4 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black text-[#0f172a]">جدول المحاضرات اليوم</CardTitle>
              <CardDescription className="text-slate-400 font-bold mt-1">حصص مسجلة ومباشرة لليوم الأكاديمي الحالي.</CardDescription>
            </div>
            <Button variant="outline" size="sm" className="rounded-xl border-slate-200 font-black px-6">التقويم الكامل</Button>
          </CardHeader>
          <CardContent className="p-10 pt-4 space-y-6">
            {SCHEDULE.map((item, idx) => (
              <div key={idx} className="flex gap-8 items-center p-6 rounded-[32px] hover:bg-slate-50 transition-all duration-300 border border-transparent hover:border-slate-100 group cursor-default">
                <div className="text-center w-24">
                  <p className="text-lg font-black text-[#0f172a]">{item.time}</p>
                </div>
                <div className={cn("w-1.5 h-16 rounded-full", item.color)}></div>
                <div className="flex-1">
                   <p className="text-xl font-black text-[#0f172a] leading-tight mb-2 group-hover:text-indigo-600 transition-colors">{item.subject}</p>
                   <p className="text-sm text-slate-400 font-black bg-slate-100 inline-block px-3 py-1 rounded-full">{item.class} • {item.type}</p>
                </div>
                <div className="flex gap-3 scale-0 group-hover:scale-100 transition-transform origin-left">
                  <Button size="icon" variant="ghost" className="rounded-2xl h-12 w-12 bg-indigo-50 text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all">
                    <Video size={20} />
                  </Button>
                  <Button size="icon" variant="ghost" className="rounded-2xl h-12 w-12 bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white transition-all">
                    <ClipboardList size={20} />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-[48px] border-none shadow-2xl shadow-indigo-100/30 overflow-hidden bg-white ring-1 ring-slate-100">
          <CardHeader className="p-10 pb-4 text-center">
            <div className="w-28 h-28 rounded-full border-4 border-white shadow-2xl p-1 mx-auto mb-6 overflow-hidden relative group">
               <img src="https://picsum.photos/seed/teacher/400" alt="teacher" className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
               <div className="absolute inset-0 bg-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <CardTitle className="text-2xl font-black text-[#0f172a]">تقدم المنهج</CardTitle>
            <p className="text-amber-600 font-bold uppercase tracking-widest text-xs mt-2">الرياضيات المتقدمة (المستوى ٢)</p>
          </CardHeader>
          <CardContent className="p-10 pt-4 space-y-8">
            {[
              { label: 'الجبر الخطـي', progress: 85, color: 'bg-indigo-600' },
              { label: 'التفاضل والتكامل', progress: 40, color: 'bg-amber-500' },
              { label: 'الهندسة الفراغية', progress: 10, color: 'bg-slate-900' },
            ].map((topic) => (
              <div key={topic.label} className="space-y-4">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-black text-[#0f172a]">{topic.label}</span>
                  <span className="text-xs font-black text-slate-400">{topic.progress}%</span>
                </div>
                <div className="h-3 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${topic.progress}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={cn("h-full rounded-full shadow-lg", topic.color)}
                  ></motion.div>
                </div>
              </div>
            ))}
            <Button className="w-full rounded-[24px] bg-[#0f172a] text-white font-black h-16 mt-8 shadow-xl shadow-indigo-100">
               تحديث سجل التقدم
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
