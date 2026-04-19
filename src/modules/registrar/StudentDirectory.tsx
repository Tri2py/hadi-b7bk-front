/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MOCK_STUDENTS } from "@/lib/mockData";
import { DataTable } from "@/components/shared/DataTable";
import { 
  UserPlus, 
  MoreVertical,
  Mail,
  MapPin,
  Phone,
  Calendar as CalendarIcon,
  Tag
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetTrigger,
  SheetDescription
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function StudentDirectory() {
  const studentColumns = [
    { 
      key: 'name', 
      label: 'اسم الطالب', 
      render: (row: any) => (
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12 border-2 border-white shadow-sm ring-1 ring-slate-100">
            <AvatarImage src={`https://picsum.photos/seed/${row.id}/200`} />
            <AvatarFallback className="bg-[#0f172a] text-white font-black">{row.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-black text-slate-900 leading-none mb-1">{row.name}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{row.email}</p>
          </div>
        </div>
      )
    },
    { key: 'grade', label: 'الصف / المستوى' },
    { key: 'enrollmentDate', label: 'تاريخ التسجيل' },
    { 
      key: 'status', 
      label: 'الحالة', 
      render: (row: any) => (
        <Badge className={row.status === 'نشط' ? "bg-emerald-50 text-emerald-600 border-none font-black px-4 py-1.5 rounded-full text-[10px]" : "bg-slate-100 text-slate-500 border-none font-black px-4 py-1.5 rounded-full text-[10px]"}>
          {row.status}
        </Badge>
      )
    },
    { 
      key: 'actions', 
      label: '', 
      render: (row: any) => (
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 hover:bg-slate-50">
              <MoreVertical size={18} />
            </Button>
          </SheetTrigger>
          <SheetContent className="w-[400px] sm:w-[540px] rounded-r-[40px] border-none shadow-2xl p-0 overflow-hidden bg-slate-50">
            <div className="h-40 bg-[#0f172a] relative">
               <div className="absolute -bottom-16 right-10">
                  <Avatar className="h-40 w-40 border-8 border-white shadow-2xl">
                    <AvatarImage src={`https://picsum.photos/seed/${row.id}/400`} />
                    <AvatarFallback className="text-5xl font-black bg-amber-500 text-[#0f172a]">{row.name.charAt(0)}</AvatarFallback>
                  </Avatar>
               </div>
            </div>
            
            <div className="p-10 pt-24 space-y-10">
              <div>
                <h3 className="text-4xl font-black tracking-tight text-[#0f172a] mb-2">{row.name}</h3>
                <p className="text-slate-400 font-bold text-lg">معرف الطالب: {row.id}</p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <Badge className="bg-indigo-50 text-indigo-600 border-none font-black px-4 py-2 rounded-2xl">القسم العلمي</Badge>
                  <Badge className="bg-amber-50 text-amber-600 border-none font-black px-4 py-2 rounded-2xl">منحة كاملة</Badge>
                  <Badge className="bg-slate-200 text-slate-700 border-none font-black px-4 py-2 rounded-2xl">{row.grade}</Badge>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 px-2">معلومات التواصل</h4>
                <div className="grid gap-4">
                  <div className="flex items-center gap-4 bg-white p-5 rounded-[28px] shadow-sm ring-1 ring-slate-100">
                    <div className="p-3 bg-slate-50 rounded-2xl text-slate-400"><Mail size={20} /></div>
                    <span className="font-bold text-slate-700">{row.email}</span>
                  </div>
                  <div className="flex items-center gap-4 bg-white p-5 rounded-[28px] shadow-sm ring-1 ring-slate-100">
                    <div className="p-3 bg-slate-50 rounded-2xl text-slate-400"><Phone size={20} /></div>
                    <span className="font-bold text-slate-700">+٩٦٦ ٥٠٠ ٠٠٠ ٠٠٠</span>
                  </div>
                  <div className="flex items-center gap-4 bg-white p-5 rounded-[28px] shadow-sm ring-1 ring-slate-100">
                    <div className="p-3 bg-slate-50 rounded-2xl text-slate-400"><MapPin size={20} /></div>
                    <span className="font-bold text-slate-700">الرياض، المملكة العربية السعودية</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 px-2">التفاصيل الأكاديمية</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-white rounded-[32px] shadow-sm ring-1 ring-slate-100 border-t-4 border-amber-500">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">نسبة الحضور</p>
                    <p className="text-3xl font-black text-[#0f172a]">٩٤.٢٪</p>
                  </div>
                  <div className="p-6 bg-white rounded-[32px] shadow-sm ring-1 ring-slate-100 border-t-4 border-indigo-500">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">المعدل التراكمي</p>
                    <p className="text-3xl font-black text-[#0f172a]">٣.٨٨</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 flex gap-4">
                <Button className="flex-1 h-16 rounded-[24px] bg-[#0f172a] text-white font-black text-lg shadow-xl shadow-indigo-100">مراسلة الطالب</Button>
                <Button variant="outline" className="flex-1 h-16 rounded-[24px] border-slate-200 font-black text-lg hover:bg-slate-50">تعديل الملف</Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      )
    }
  ];

  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">سجل الطلاب</h1>
          <p className="text-slate-500 font-bold text-lg">إدارة بيانات الطلاب، الحالات الأكاديمية، والتسجيلات الجديدة.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-12 px-6">تحميل السجل الكامل</Button>
          <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
            <UserPlus className="ml-2 h-5 w-5" /> إضافة طالب جديد
          </Button>
        </div>
      </div>

      <DataTable 
        title="الطلاب المسجلين حالياً" 
        columns={studentColumns} 
        data={MOCK_STUDENTS} 
        onSearch={() => {}}
      />
    </div>
  );
}
