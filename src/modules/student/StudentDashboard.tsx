/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StatsCard } from "@/components/shared/StatsCard";
import { cn } from "@/lib/utils";
import { 
  GraduationCap, 
  BookOpen, 
  Calendar as CalendarIcon, 
  CreditCard,
  Rocket,
  Plus,
  ArrowLeft,
  ChevronLeft,
  Clock,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

const MY_COURSES = [
  { id: '1', title: 'Calculus I', instructor: 'د. سارة ميلر', progress: 65, nextClass: 'غداً، ١٠:٠٠ ص' },
  { id: '2', title: 'تاريخ العالم القديم', instructor: 'أ. جيمس ويلسون', progress: 42, nextClass: 'اليوم، ٠٢:٠٠ م' },
  { id: '3', title: 'علوم الحاسوب', instructor: 'أ. أليكس تشن', progress: 100, nextClass: 'مكتمل' },
];

export default function StudentDashboard() {
  return (
    <div className="space-y-12 max-w-[1400px] mx-auto">
      <div className="bg-[#0f172a] rounded-[48px] p-10 md:p-16 text-white relative overflow-hidden group shadow-2xl shadow-indigo-200/20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] -mr-32 -mt-32 group-hover:bg-amber-500/20 transition-all duration-1000"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] -ml-20 -mb-20"></div>
        
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          <div className="space-y-6">
            <Badge className="bg-amber-500 text-[#0f172a] border-none font-black uppercase tracking-widest text-[10px] py-1.5 px-4 rounded-full">التميز الأكاديمي</Badge>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-tight">
              هل أنت مستعد <br /> 
              لتعلم شيء <span className="text-amber-500 italic">جديد</span> اليوم؟
            </h1>
            <p className="text-slate-400 text-xl font-bold max-w-lg leading-relaxed">لقد أنجزت ٨٥٪ من أهدافك الأسبوعية. استمر في هذا الأداء الرائع!</p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button className="rounded-2xl bg-white text-[#0f172a] font-black px-10 h-16 text-lg hover:bg-amber-50 transition-all shadow-xl">
                متابعة آخر درس <Play className="mr-3 h-5 w-5 fill-[#0f172a]" />
              </Button>
              <Button variant="ghost" className="text-white font-black hover:bg-white/10 rounded-2xl h-16 px-8 text-lg">
                عرض الواجبات <ArrowLeft className="mr-3 h-5 w-5" />
              </Button>
            </div>
          </div>
          
          <div className="hidden lg:block shrink-0">
             <div className="w-64 h-64 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[48px] p-10 flex flex-col justify-between shadow-2xl">
                <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center text-amber-500">
                    <Rocket size={32} />
                </div>
                <div>
                   <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">الترتيب العالمي</p>
                   <p className="text-5xl font-black text-white">#١٢</p>
                </div>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <StatsCard label="المعدل التراكمي" value="٣.٩٢" change={0.05} trend="up" icon={GraduationCap} />
        <StatsCard label="الساعات المعتمدة" value="١٨/٢٤" change={12} trend="up" icon={BookOpen} />
        <StatsCard label="نسبة الحضور" value="٩٨٪" change={1.2} trend="up" icon={CalendarIcon} />
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black tracking-tight text-[#0f172a]">دوراتي التعليمية</h2>
          <Button variant="ghost" className="text-amber-600 font-black px-6 hover:bg-amber-50 rounded-xl border border-amber-100">
            عرض كافة الدورات <ChevronLeft size={18} className="mr-2" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MY_COURSES.map((course) => (
            <Card key={course.id} className="rounded-[40px] border-none shadow-2xl shadow-indigo-100/30 hover:shadow-indigo-200/50 transition-all duration-500 group bg-white flex flex-col ring-1 ring-slate-100">
              <CardHeader className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-[#0f172a] group-hover:text-amber-500 transition-all">
                    <BookOpen size={24} />
                  </div>
                  <Badge variant={course.progress === 100 ? "default" : "secondary"} className={cn(
                    "font-black px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest border-none",
                    course.progress === 100 ? "bg-emerald-50 text-emerald-600" : "bg-indigo-50 text-indigo-500"
                  )}>
                    {course.progress === 100 ? "مكتمل" : "قيد الدراسة"}
                  </Badge>
                </div>
                <h3 className="text-2xl font-black tracking-tight text-[#0f172a] mb-2 group-hover:text-indigo-600 transition-colors">{course.title}</h3>
                <p className="text-slate-400 font-bold">{course.instructor}</p>
              </CardHeader>
              <CardContent className="p-8 pt-0 flex-1">
                 <div className="space-y-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-end">
                         <span className="text-xs font-black text-slate-400 uppercase tracking-widest">مستوى الإتقان</span>
                         <span className="text-sm font-black text-[#0f172a]">{course.progress}%</span>
                      </div>
                      <div className="h-2.5 bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                        <motion.div 
                           initial={{ width: 0 }}
                           animate={{ width: `${course.progress}%` }}
                           transition={{ duration: 1, delay: 0.5 }}
                           className={cn(
                             "h-full rounded-full shadow-lg",
                             course.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-600'
                           )}
                        ></motion.div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-black text-slate-500 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                       <Clock size={16} className="text-amber-500" /> 
                       <span>الموعد القادم: {course.nextClass}</span>
                    </div>
                 </div>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button variant="ghost" className="w-full rounded-[20px] bg-slate-50 hover:bg-[#0f172a] hover:text-white font-black h-14 transition-all border border-transparent hover:border-indigo-500/20">
                   دخول قاعة الدرس
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
