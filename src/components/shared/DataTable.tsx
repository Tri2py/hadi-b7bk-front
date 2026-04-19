/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronLeft, ChevronRight, FileDown, Filter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface DataTableProps {
  columns: { key: string; label: string; render?: (row: any) => React.ReactNode }[];
  data: any[];
  title?: string;
  onSearch?: (term: string) => void;
  actions?: React.ReactNode;
}

export function DataTable({ columns, data, title, onSearch, actions }: DataTableProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          {title && <h2 className="text-3xl font-black tracking-tight text-[#0f172a]">{title}</h2>}
          <p className="text-slate-400 font-bold text-sm mt-1">يوجد {data.length} سجل في المجموع.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative group">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors" size={18} />
            <Input 
              placeholder="ابحث هنا..." 
              className="pr-12 w-72 h-12 bg-white rounded-2xl border-slate-100 shadow-sm focus:ring-amber-500/10 focus:border-amber-500 font-bold"
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>
          <Button variant="outline" className="rounded-2xl border-slate-100 h-12 px-6 font-black hover:bg-slate-50">
            <FileDown className="ml-2 h-4 w-4" /> تصدير
          </Button>
          {actions}
        </div>
      </div>

      <div className="bg-white rounded-[40px] shadow-2xl shadow-indigo-100/30 overflow-hidden ring-1 ring-slate-100">
        <Table>
          <TableHeader className="bg-slate-50/50">
            <TableRow className="hover:bg-transparent border-slate-100 h-16">
              {columns.map((col) => (
                <TableHead key={col.key} className="px-10 font-black text-slate-500 text-right uppercase tracking-widest text-xs">
                  {col.label}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence mode="popLayout">
              {data.map((row, idx) => (
                <motion.tr
                  key={row.id || idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group hover:bg-amber-50/10 transition-all duration-300 border-slate-50 h-[90px]"
                >
                  {columns.map((col) => (
                    <TableCell key={col.key} className="px-10 font-bold text-slate-600 transition-colors group-hover:text-[#0f172a]">
                      {col.render ? col.render(row) : row[col.key]}
                    </TableCell>
                   ))}
                </motion.tr>
              ))}
            </AnimatePresence>
          </TableBody>
        </Table>
        
        <div className="flex items-center justify-between p-10 bg-white border-t border-slate-50">
          <p className="text-sm text-slate-400 font-bold">
            مشاهدة الصفحة ١ من أصل ١٠
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" size="icon" className="rounded-2xl h-11 w-11 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
              <ChevronRight size={20} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-2xl h-11 w-11 bg-[#0f172a] text-white hover:bg-slate-800 transition-all font-black">
              ١
            </Button>
            <Button variant="ghost" size="icon" className="rounded-2xl h-11 w-11 bg-slate-50 hover:bg-indigo-50 transition-all">
              ٢
            </Button>
            <Button variant="ghost" size="icon" className="rounded-2xl h-11 w-11 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 transition-all">
              <ChevronLeft size={20} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
