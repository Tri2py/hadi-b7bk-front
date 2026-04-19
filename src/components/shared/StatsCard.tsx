/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatsCardProps {
  key?: string | number;
  label: string;
  value: string | number;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon?: any;
}

export function StatsCard({ label, value, change, trend, icon: Icon }: StatsCardProps) {
  return (
    <Card className="rounded-[32px] border-slate-100 bg-white hover:shadow-2xl hover:shadow-indigo-100 transition-all group overflow-hidden border-none shadow-lg shadow-slate-100">
      <CardContent className="p-7">
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-[#0f172a] group-hover:text-amber-500 transition-all duration-500 shadow-sm">
            {Icon && <Icon size={24} strokeWidth={2.5} />}
          </div>
          {change !== undefined && (
            <div className={cn(
              "flex items-center gap-1 text-xs font-black px-3 py-1.5 rounded-full transition-all",
              trend === 'up' ? "bg-emerald-50 text-emerald-600" : 
              trend === 'down' ? "bg-rose-50 text-rose-600" : "bg-slate-50 text-slate-600"
            )}>
              {trend === 'up' ? <TrendingUp size={14} /> : 
               trend === 'down' ? <TrendingDown size={14} /> : <Minus size={14} />}
              <span>{Math.abs(change)}%</span>
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-widest">{label}</p>
          <h3 className="text-4xl font-black text-[#0f172a] tracking-tighter">{value}</h3>
          <div className="mt-4 h-1 w-12 bg-amber-500/20 rounded-full group-hover:w-full transition-all duration-700"></div>
        </div>
      </CardContent>
    </Card>
  );
}
