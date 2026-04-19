/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/useAuthStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { School, ArrowLeft, Loader2, ShieldCheck, CreditCard, GraduationCap, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { UserRole } from '@/types';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleLogin = (role: UserRole) => {
    setLoading(true);
    setTimeout(() => {
      login(role);
      setLoading(false);
      
      const routes: Record<UserRole, string> = {
        admin: '/admin/dashboard',
        manager: '/manager/dashboard',
        academic: '/academic/courses',
        registrar: '/registrar/students',
        finance: '/finance/invoices',
        teacher: '/teacher/dashboard',
        student: '/student/dashboard',
        parent: '/parent/dashboard',
      };
      
      navigate(routes[role]);
    }, 1500);
  };

  const roles: { role: UserRole; title: string; icon: any; color: string }[] = [
    { role: 'admin', title: 'مدير النظام', icon: ShieldCheck, color: 'bg-indigo-50 text-indigo-700' },
    { role: 'finance', title: 'المسؤول المالي', icon: CreditCard, color: 'bg-emerald-50 text-emerald-700' },
    { role: 'academic', title: 'رئيس الأكاديمية', icon: Users, color: 'bg-amber-50 text-amber-700' },
    { role: 'teacher', title: 'عضو هيئة التدريس', icon: School, color: 'bg-blue-50 text-blue-700' },
    { role: 'student', title: 'بوابة الطالب', icon: GraduationCap, color: 'bg-rose-50 text-rose-700' },
  ];

  return (
    <div className="flex min-h-screen bg-white">
      {/* Right side: Branding/Visuals (Swapped for Arabic Layout) */}
      <div className="hidden lg:block lg:w-1/2 p-8 group">
        <div className="h-full w-full rounded-[40px] bg-[#0f172a] p-12 flex flex-col justify-between overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] -ml-32 -mt-32"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] -mr-32 -mb-32"></div>
          
          <div className="relative">
            <div className="flex items-center gap-3 text-white/40 mb-12">
              <div className="h-px w-12 bg-amber-500/30"></div>
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-amber-500/80">مستقبل التعليم الذكي</span>
            </div>
            <h2 className="text-6xl font-black text-white leading-tight">
              أدر <span className="text-amber-500 italic">معهدك</span> <br />
              بكفاءة واحترافية <br />
              عالية.
            </h2>
          </div>

          <div className="relative">
             <div className="grid grid-cols-2 gap-4">
               {[1, 2, 3, 4].map((i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[24px]"
                 >
                   <div className="w-10 h-10 bg-amber-500/20 rounded-xl mb-4 flex items-center justify-center">
                     <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                   </div>
                   <div className="h-3 w-2/3 bg-white/20 rounded-full mb-2"></div>
                   <div className="h-2 w-full bg-white/10 rounded-full"></div>
                 </motion.div>
               ))}
             </div>
          </div>

          <div className="relative flex items-center justify-between text-white/40">
            <p className="text-sm font-medium">© ٢٠٢٦ إيدو ماستر برو</p>
            <div className="flex gap-4">
              <span className="text-sm hover:text-white cursor-pointer transition-colors">الخصوصية</span>
              <span className="text-sm hover:text-white cursor-pointer transition-colors">الشروط</span>
            </div>
          </div>
        </div>
      </div>

      {/* Left side: Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-24 xl:px-32">
        <div className="max-w-md w-full mx-auto space-y-8">
          <div className="space-y-2">
            <div className="inline-flex p-3 bg-[#0f172a] rounded-2xl text-amber-500 mb-4 shadow-xl shadow-amber-500/10">
              <School size={32} />
            </div>
            <h1 className="text-4xl font-black tracking-tight text-slate-900">أهلاً بك مجدداً.</h1>
            <p className="text-slate-500 text-lg">قم بتسجيل الدخول إلى حساب إيدو ماستر برو الخاص بك.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-bold flex justify-between">
                <span>البريد الإلكتروني</span>
              </Label>
              <Input 
                id="email" 
                placeholder="alex@edumaster.com" 
                className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white text-right" 
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" title="كلمة المرور" className="font-bold">كلمة المرور</Label>
                <button className="text-xs font-bold text-amber-600 hover:underline">نسيت كلمة المرور؟</button>
              </div>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                className="h-12 rounded-xl bg-slate-50 border-slate-100 focus:bg-white text-right" 
              />
            </div>
            <Button 
              onClick={() => handleLogin('admin')}
              className="w-full h-12 rounded-xl bg-[#0f172a] text-white font-bold text-lg hover:shadow-xl hover:shadow-indigo-200 transition-all"
            >
              تسجيل الدخول <ArrowLeft className="mr-2 h-5 w-5" />
            </Button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-100 italic" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-slate-400 font-bold tracking-widest italic">نشط الدخول السريع (للعرض)</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {roles.map((item) => (
              <button
                key={item.role}
                disabled={loading}
                onClick={() => handleLogin(item.role)}
                className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 hover:border-amber-500 hover:shadow-lg hover:shadow-amber-50 transition-all group text-right"
              >
                <div className={`p-2 rounded-xl ${item.color} group-hover:bg-[#0f172a] group-hover:text-amber-500 transition-colors`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-none mb-1">{item.title}</p>
                  <p className="text-[10px] text-slate-400 capitalize">{item.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">
          <Loader2 className="animate-spin text-[#0f172a] mb-4" size={48} />
          <p className="text-xl font-black text-slate-900">جاري تهيئة بيئة العمل...</p>
        </div>
      )}
    </div>
  );
}
