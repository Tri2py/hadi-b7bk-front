/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StatsCard } from "@/components/shared/StatsCard";
import { 
  Users, 
  GraduationCap, 
  Calendar, 
  CreditCard,
  MessageSquare,
  AlertCircle,
  Clock,
  ExternalLink,
  ChevronLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function ParentDashboard() {
  return (
    <div className="space-y-12 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">بوابة أولياء الأمور</h1>
          <p className="text-slate-500 font-bold text-lg">متابعة المسيرة الأكاديمية والنمو التربوي لأبنائكم.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-12 px-6">
             <MessageSquare className="ml-2 h-5 w-5" /> مراسلة المعلمين
          </Button>
          <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
            <CreditCard className="ml-2 h-5 w-5" /> تسديد الرسوم
          </Button>
        </div>
      </div>

      <Tabs defaultValue="child1" className="w-full">
        <TabsList className="bg-white border border-slate-50 p-1 rounded-[24px] h-16 mb-10 shadow-xl shadow-indigo-100/20">
          <TabsTrigger value="child1" className="rounded-[18px] px-8 data-[state=active]:bg-[#0f172a] data-[state=active]:text-white font-black transition-all flex items-center gap-3">
            <Avatar className="h-8 w-8 border-2 border-white shadow-sm">
              <AvatarImage src="https://picsum.photos/seed/child1/100" />
              <AvatarFallback>أ</AvatarFallback>
            </Avatar>
            أحمد المنصور
          </TabsTrigger>
          <TabsTrigger value="child2" className="rounded-[18px] px-8 data-[state=active]:bg-[#0f172a] data-[state=active]:text-white font-black transition-all flex items-center gap-3 text-slate-400">
            <Avatar className="h-8 w-8 border-2 border-white shadow-sm opacity-50">
              <AvatarImage src="https://picsum.photos/seed/child2/100" />
              <AvatarFallback>ل</AvatarFallback>
            </Avatar>
            ليلى المنصور
          </TabsTrigger>
        </TabsList>

        <TabsContent value="child1" className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 outline-none">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatsCard label="نسبة الحضور" value="٩٨.٢٪" change={1.5} trend="up" icon={Calendar} />
            <StatsCard label="متوسط التقييم" value="أ+" change={0} trend="neutral" icon={GraduationCap} />
            <StatsCard label="السلوك العام" value="ممتاز" change={0} trend="neutral" icon={AlertCircle} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <Card className="rounded-[48px] border-none shadow-2xl shadow-indigo-100/30 overflow-hidden bg-white ring-1 ring-slate-100">
              <CardHeader className="p-10 pb-4 border-b border-slate-50">
                <CardTitle className="text-2xl font-black text-[#0f172a]">آخر التحديثات الأكاديمية</CardTitle>
                <CardDescription className="text-slate-400 font-bold mt-1">نتائج الاختبارات والواجبات الأخيرة لأحمد.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-6">
                {[
                  { title: 'اختبار الرياضيات (الفصل ٤)', score: '١٨/٢٠', date: 'أمس' },
                  { title: 'مقال مادة التاريخ', score: 'ممتاز', date: 'منذ ٣ أيام' },
                  { title: 'تقرير مختبر العلوم', score: 'قيد التقييم', date: 'منذ ٥ أيام' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-6 rounded-[32px] bg-slate-50 border border-transparent hover:border-indigo-500/10 hover:bg-white hover:shadow-xl transition-all duration-300">
                    <div>
                      <p className="text-lg font-black text-[#0f172a]">{item.title}</p>
                      <p className="text-sm text-slate-400 font-bold">{item.date}</p>
                    </div>
                    <Badge variant="secondary" className="bg-white text-[#0f172a] font-black border-none shadow-md px-5 py-2 rounded-full text-sm">{item.score}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-[48px] border-none shadow-2xl shadow-indigo-100/30 overflow-hidden bg-white ring-1 ring-slate-100">
              <CardHeader className="p-10 pb-4 border-b border-slate-50">
                <CardTitle className="text-2xl font-black text-[#0f172a]">الفعاليات القادمة</CardTitle>
                <CardDescription className="text-slate-400 font-bold mt-1">مواعيد هامة ولقاءات أولياء الأمور المرتقبة.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-8">
                {[
                  { title: 'اجتماع أولياء الأمور والمعلمين', date: 'مارس ٢٥, ٢٠٢٤', time: '٠٤:٠٠ م' },
                  { title: 'يوم الرياضة السنوي', date: 'أبريل ٠٢, ٢٠٢٤', time: '٠٩:٠٠ ص' },
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 items-center group">
                    <div className="w-16 h-16 rounded-[24px] bg-[#0f172a] text-white flex flex-col items-center justify-center flex-shrink-0 shadow-xl group-hover:bg-amber-500 transition-colors">
                       <p className="text-[10px] font-black uppercase leading-none mb-1 opacity-50">{item.date.split(' ')[0]}</p>
                       <p className="text-2xl font-black leading-none">{item.date.split(' ')[1].replace(',', '')}</p>
                    </div>
                    <div>
                      <p className="text-xl font-black text-[#0f172a] leading-tight mb-1 group-hover:text-indigo-600 transition-colors">{item.title}</p>
                      <div className="flex items-center gap-2 text-sm text-slate-400 font-bold">
                         <Clock size={16} className="text-amber-500" /> {item.time}
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="ghost" className="w-full h-14 rounded-2xl bg-indigo-50 text-indigo-700 font-black mt-4 hover:bg-indigo-600 hover:text-white transition-all">الاطلاع على التقويم الكامل</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="child2">
           <div className="flex flex-col items-center justify-center p-24 text-center space-y-6">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center text-slate-200">
                 <Users size={48} className="animate-pulse" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-[#0f172a]">جاري تبديل ملف الطالب...</h3>
                <p className="text-slate-400 font-bold max-w-xs mx-auto mt-2">نحن نحضر لك السجل الأكاديمي والتحليلات الخاصة بليلى المنصور.</p>
              </div>
           </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
