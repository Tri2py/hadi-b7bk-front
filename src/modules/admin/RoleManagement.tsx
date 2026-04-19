/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  ChevronRight, 
  MoreVertical, 
  Plus,
  Shield,
  Eye,
  Edit2,
  Trash2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const MOCK_ROLES = [
  { 
    name: 'مدير نظام كامل', 
    slug: 'super_admin',
    description: 'صلاحيات كاملة على كافة أقسام النظام والبيانات والتقارير.',
    usersCount: 2,
    permissions: 48
  },
  { 
    name: 'المحاسب المالي', 
    slug: 'finance_manager',
    description: 'إدارة الفواتير، المصاريف، التقارير المالية، والرواتب.',
    usersCount: 3,
    permissions: 12
  },
  { 
    name: 'مسجل الطلاب', 
    slug: 'registrar',
    description: 'إدارة بيانات الطلاب، التسجيل، والجداول الدراسية.',
    usersCount: 5,
    permissions: 24
  },
  { 
    name: 'رئيس الأكاديمية', 
    slug: 'academic_head',
    description: 'إدارة المناهج، المدرسين، والتقييمات الأكاديمية.',
    usersCount: 1,
    permissions: 32
  }
];

export default function RoleManagement() {
  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">الأدوار والصلاحيات</h1>
          <p className="text-slate-500 font-bold text-lg">تعريف الأدوار الوظيفية وتخصيص مستويات الوصول لكل مجموعة.</p>
        </div>
        <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
          <Plus className="ml-2 h-5 w-5" /> إضافة دور جديد
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {MOCK_ROLES.map((role) => (
          <Card key={role.slug} className="border-none shadow-2xl shadow-indigo-50/50 rounded-[40px] bg-white ring-1 ring-slate-100 overflow-hidden group hover:ring-indigo-500/20 transition-all duration-300">
            <CardHeader className="p-8 pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 group-hover:bg-[#0f172a] group-hover:text-white transition-all duration-500 shadow-lg shadow-indigo-100/50">
                    <ShieldCheck size={28} />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-black text-[#0f172a]">{role.name}</CardTitle>
                    <CardDescription className="font-bold text-indigo-600">{role.usersCount} مستخدمون مرتبطون</CardDescription>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-amber-50 text-amber-600 font-black px-4 py-1 rounded-full text-[10px] uppercase tracking-widest">{role.permissions} صلاحية</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8 pt-4">
              <p className="text-slate-500 font-bold leading-relaxed mb-8">{role.description}</p>
              <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="h-10 px-4 rounded-xl font-black text-indigo-600 hover:bg-indigo-50">
                    <Edit2 size={16} className="ml-2" /> تعديل
                  </Button>
                  <Button variant="ghost" size="sm" className="h-10 px-4 rounded-xl font-black text-slate-400 hover:bg-slate-50">
                    <Eye size={16} className="ml-2" /> معاينة
                  </Button>
                </div>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-rose-400 hover:bg-rose-50 hover:text-rose-600">
                  <Trash2 size={18} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
