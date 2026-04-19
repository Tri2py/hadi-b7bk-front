/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { DataTable } from '@/components/shared/DataTable';
import { 
  History, 
  Search, 
  Filter, 
  Download,
  AlertCircle,
  Clock,
  User,
  Activity,
  ShieldAlert
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const MOCK_LOGS = [
  { id: '1', user: 'أحمد علي', action: 'تغيير صلاحيات', target: 'سارة حسن', time: 'منذ ١٠ دقائق', severity: 'عالية', ip: '192.168.1.1' },
  { id: '2', user: 'خالد عمر', action: 'حذف طالب', target: 'عمر ياسين', time: 'منذ ٣٤ دقيقة', severity: 'حرجة', ip: '192.168.1.45' },
  { id: '3', user: 'ليلى محمود', action: 'إنشاء فاتورة', target: 'أحمد محمد', time: 'منذ ساعة', severity: 'منخفضة', ip: '192.168.1.22' },
  { id: '4', user: 'النظام', action: 'نسخة احتياطية', target: 'قاعدة البيانات', time: 'منذ ساعتين', severity: 'متوسطة', ip: 'localhost' },
];

export default function AuditLogs() {
  const columns = [
    { 
      key: 'user', 
      label: 'المستخدم', 
      render: (row: any) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-[#0f172a]">
            <User size={18} />
          </div>
          <span className="font-black text-slate-900">{row.user}</span>
        </div>
      )
    },
    { key: 'action', label: 'العملية', render: (row: any) => <span className="font-bold text-indigo-600">{row.action}</span> },
    { key: 'target', label: 'الهدف', render: (row: any) => <span className="font-black text-slate-500">{row.target}</span> },
    { 
      key: 'severity', 
      label: 'المستوى', 
      render: (row: any) => {
        const styles: any = {
          'حرجة': 'bg-rose-50 text-rose-600',
          'عالية': 'bg-orange-50 text-orange-600',
          'متوسطة': 'bg-amber-50 text-amber-600',
          'منخفضة': 'bg-emerald-50 text-emerald-600',
        };
        return (
          <Badge className={`${styles[row.severity]} border-none font-black px-4 py-1 rounded-full text-[10px]`}>
            {row.severity === 'حرجة' && <ShieldAlert size={12} className="ml-1" />}
            {row.severity}
          </Badge>
        );
      }
    },
    { 
      key: 'time', 
      label: 'الوقت', 
      render: (row: any) => (
        <div className="flex items-center gap-2 text-slate-400 font-bold">
          <Clock size={14} />
          <span>{row.time}</span>
        </div>
      )
    },
    { key: 'ip', label: 'IP', render: (row: any) => <span className="font-mono text-[10px] text-slate-300">{row.ip}</span> },
  ];

  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">سجلات المراجعة</h1>
          <p className="text-slate-500 font-bold text-lg">مراقبة كافة التحركات والعمليات الحساسة التي تمت داخل النظام.</p>
        </div>
        <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-12 px-6">
          <Download className="ml-2 h-5 w-5" /> تحميل السجل الخام
        </Button>
      </div>

      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black text-[#0f172a] tracking-tight flex items-center gap-3">
             <History className="text-amber-500" /> تتبع العمليات الأخيرة
          </h2>
          <Button variant="ghost" className="text-slate-500 font-black h-11 px-6 rounded-xl border border-slate-100">
            <Filter size={18} className="ml-2" /> تصفية السجل
          </Button>
        </div>
        <DataTable columns={columns} data={MOCK_LOGS} onSearch={() => {}} />
      </div>
    </div>
  );
}
