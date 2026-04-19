/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DataTable } from '@/components/shared/DataTable';
import { 
  UserPlus, 
  MoreVertical, 
  Mail, 
  Shield, 
  UserCheck, 
  UserX,
  Filter,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const MOCK_USERS = [
  { id: '1', name: 'أحمد علي', email: 'ahmed@edumaster.com', role: 'مدير نظام', status: 'نشط', lastLogin: 'منذ ساعتين' },
  { id: '2', name: 'سارة حسن', email: 'sara@edumaster.com', role: 'محاسب', status: 'نشط', lastLogin: 'منذ ٥ ساعات' },
  { id: '3', name: 'خالد عمر', email: 'khaled@edumaster.com', role: 'رئيس أكاديمي', status: 'غير نشط', lastLogin: 'منذ يومين' },
  { id: '4', name: 'ليلى محمود', email: 'layla@edumaster.com', role: 'مسجل طلاب', status: 'نشط', lastLogin: 'الآن' },
];

export default function UserManagement() {
  const columns = [
    { 
      key: 'name', 
      label: 'المستخدم', 
      render: (row: any) => (
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12 border-2 border-white shadow-sm ring-1 ring-slate-100">
            <AvatarFallback className="bg-[#0f172a] text-white font-black">{row.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-black text-[#0f172a] leading-none mb-1">{row.name}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{row.email}</p>
          </div>
        </div>
      )
    },
    { 
      key: 'role', 
      label: 'الدور الوظيفي',
      render: (row: any) => (
        <div className="flex items-center gap-2">
          <Shield size={14} className="text-amber-500" />
          <span className="font-bold text-slate-700">{row.role}</span>
        </div>
      )
    },
    { 
      key: 'status', 
      label: 'الحالة', 
      render: (row: any) => (
        <Badge className={cn(
          "rounded-full px-4 py-1.5 font-black border-none text-[10px] uppercase tracking-widest",
          row.status === 'نشط' ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
        )}>
          {row.status === 'نشط' ? <UserCheck size={12} className="ml-1" /> : <UserX size={12} className="ml-1" />}
          {row.status}
        </Badge>
      )
    },
    { key: 'lastLogin', label: 'آخر ظهور', render: (row: any) => <span className="text-slate-400 font-bold">{row.lastLogin}</span> },
    { 
      key: 'actions', 
      label: '', 
      render: () => (
        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-slate-50">
          <MoreVertical size={18} />
        </Button>
      )
    }
  ];

  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">إدارة المستخدمين</h1>
          <p className="text-slate-500 font-bold text-lg">التحكم في حسابات الموظفين، والمشرفين، وصلاحيات الوصول.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-12 px-6">
            <Download className="ml-2 h-5 w-5" /> تصدير القائمة
          </Button>
          <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
            <UserPlus className="ml-2 h-5 w-5" /> إضافة مستخدم جديد
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black text-[#0f172a] tracking-tight">قائمة الموظفين</h2>
          <Button variant="ghost" className="text-slate-500 font-black h-11 px-6 rounded-xl border border-slate-100">
            <Filter size={18} className="ml-2" /> تصفية
          </Button>
        </div>
        <DataTable columns={columns} data={MOCK_USERS} onSearch={() => {}} />
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
