/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MOCK_INVOICES, MOCK_DASHBOARD_STATS } from "@/lib/mockData";
import { StatsCard } from "@/components/shared/StatsCard";
import { DataTable } from "@/components/shared/DataTable";
import { 
  CreditCard, 
  FileText, 
  AlertCircle, 
  CheckCircle2, 
  Plus, 
  MoreVertical,
  Download,
  Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function FinanceInvoices() {
  const invoiceColumns = [
    { key: 'id', label: 'رقم الفاتورة', render: (row: any) => <span className="font-black text-slate-400">#{row.id}</span> },
    { key: 'student', label: 'اسم الطالب', render: (row: any) => <span className="font-black text-[#0f172a]">{row.student}</span> },
    { key: 'amount', label: 'المبلغ', render: (row: any) => <span className="font-black text-indigo-600">${row.amount.toLocaleString()}</span> },
    { key: 'date', label: 'تاريخ الاستحقاق', render: (row: any) => <span className="text-slate-500 font-bold">{row.date}</span> },
    { 
      key: 'status', 
      label: 'الحالة', 
      render: (row: any) => {
        let colors = "bg-slate-50 text-slate-600";
        if (row.status === 'مدفوع') colors = "bg-emerald-50 text-emerald-600";
        if (row.status === 'معلق') colors = "bg-amber-50 text-amber-600";
        if (row.status === 'متأخر') colors = "bg-rose-50 text-rose-600";
        return (
          <Badge className={`${colors} border-none font-black px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest`}>
            {row.status}
          </Badge>
        );
      }
    },
    { 
      key: 'actions', 
      label: '', 
      render: () => (
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 hover:bg-slate-50">
            <Download size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 hover:bg-slate-50">
            <MoreVertical size={16} />
          </Button>
        </div>
      )
    }
  ];

  const icons = [CreditCard, FileText, AlertCircle, CheckCircle2];

  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">إدارة الفواتير والرسوم</h1>
          <p className="text-slate-500 font-bold text-lg">تتبع التدفقات النقدية، الفواتير المستحقة، والتقارير المالية.</p>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" className="rounded-2xl border-slate-200 font-black h-12 px-6">تحميل كشف الحساب</Button>
          <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
            <Plus className="ml-2 h-5 w-5" /> إنشاء فاتورة
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {MOCK_DASHBOARD_STATS.finance.map((stat, i) => (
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

      <div className="space-y-8">
        <div className="items-center justify-between flex">
           <h2 className="text-3xl font-black text-[#0f172a] tracking-tight">قائمة الفواتير الأخيرة</h2>
           <Button variant="ghost" className="text-slate-500 font-black h-11 px-6 rounded-xl border border-slate-100">
             <Filter size={18} className="ml-2" /> تصفية النتائج
           </Button>
        </div>
        <DataTable columns={invoiceColumns} data={MOCK_INVOICES} onSearch={() => {}} />
      </div>
    </div>
  );
}
