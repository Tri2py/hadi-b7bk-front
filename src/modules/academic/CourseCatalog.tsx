/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MOCK_COURSES } from "@/lib/mockData";
import { 
  BookOpen, 
  Users, 
  Clock, 
  Search, 
  Plus, 
  Filter,
  ArrowLeft,
  MoreVertical,
  GraduationCap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { motion } from "framer-motion";

export default function CourseCatalog() {
  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">كتالوج الدورات الدراسية</h1>
          <p className="text-slate-500 font-bold text-lg">إدارة المناهج التعليمية، المواد الدراسية، وتعيينات الهيئة التدريسية.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative group hidden lg:block">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors" size={20} />
            <Input placeholder="ابحث عن دورة..." className="pr-12 w-80 rounded-2xl border-slate-100 bg-white h-12 font-bold focus:ring-4 focus:ring-amber-500/5 transition-all" />
          </div>
          <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-12 px-6">
            <Filter className="ml-2 h-5 w-5" /> تصفية
          </Button>
          <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
            <Plus className="ml-2 h-5 w-5" /> إضافة دورة
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
        {MOCK_COURSES.map((course, idx) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <Card className="rounded-[40px] border-none shadow-2xl shadow-indigo-100/30 hover:shadow-indigo-200/50 transition-all duration-500 group overflow-hidden bg-white h-full flex flex-col ring-1 ring-slate-100 hover:ring-indigo-500/20">
              <CardHeader className="p-0">
                <div className="h-48 bg-slate-100 relative overflow-hidden">
                   <img 
                    src={`https://picsum.photos/seed/${course.id}/600/400`} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                    referrerPolicy="no-referrer"
                   />
                   <div className="absolute top-6 right-6">
                     <Badge className="bg-white/90 backdrop-blur-md text-[#0f172a] border-none font-black px-4 py-1.5 rounded-full uppercase text-[10px] tracking-widest shadow-lg">
                       {course.type}
                     </Badge>
                   </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 flex-1">
                <div className="mb-6">
                  <h3 className="text-2xl font-black text-[#0f172a] leading-tight mb-3 group-hover:text-indigo-600 transition-colors">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-3 text-slate-400">
                    <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center">
                       <GraduationCap size={14} className="text-slate-500" />
                    </div>
                    <span className="font-bold text-sm">{course.instructor}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-2xl">
                    <Users size={16} className="text-amber-500" />
                    <span className="text-[11px] font-black text-[#0f172a]">{course.students} طالب</span>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-2xl">
                    <Clock size={16} className="text-indigo-500" />
                    <span className="text-[11px] font-black text-[#0f172a]">٤٨ ساعة</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-8 pt-0">
                <Button variant="ghost" className="w-full rounded-[20px] bg-slate-50 hover:bg-[#0f172a] hover:text-white font-black group/btn transition-all h-14 border border-transparent hover:border-indigo-500/20">
                  عرض تفاصيل المنهج <ArrowLeft className="mr-2 h-5 w-5 transform group-hover/btn:-translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
