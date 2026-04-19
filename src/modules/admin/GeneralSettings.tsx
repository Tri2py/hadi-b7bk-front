/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Settings, 
  Globe, 
  Bell, 
  ShieldCheck, 
  Smartphone, 
  Mail, 
  Cloud, 
  Database,
  Save,
  Palette,
  Layout
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function GeneralSettings() {
  return (
    <div className="space-y-12 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-2 border-b border-slate-100">
        <div>
          <h1 className="text-4xl font-black text-[#0f172a] tracking-tight mb-2">الإعدادات العامة</h1>
          <p className="text-slate-500 font-bold text-lg">تخصيص النظام، إدارة الهوية البصرية، وإعدادات الخادم.</p>
        </div>
        <Button className="bg-[#0f172a] text-white rounded-2xl h-12 px-8 font-black shadow-xl shadow-indigo-100">
          <Save className="ml-2 h-5 w-5" /> حفظ كافة التغييرات
        </Button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
        <div className="space-y-8 xl:col-span-2">
          <Card className="border-none shadow-2xl shadow-indigo-50/50 rounded-[48px] bg-white ring-1 ring-slate-100 overflow-hidden">
            <CardHeader className="p-10 pb-6 border-b border-slate-50">
              <CardTitle className="text-2xl font-black flex items-center gap-3">
                <Globe className="text-amber-500" /> المعلومات الأساسية للمعهد
              </CardTitle>
              <CardDescription className="text-slate-400 font-bold mt-1">تحديد الهوية، الشعار، ومعلومات التواصل الرسمية.</CardDescription>
            </CardHeader>
            <CardContent className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-sm font-black text-slate-900">اسم المعهد (بالعربية)</Label>
                  <Input defaultValue="معهد إيدو ماستر الدولي" className="h-14 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500 transition-all font-bold" />
                </div>
                <div className="space-y-3">
                  <Label className="text-sm font-black text-slate-900">الاسم الرسمي (بالإنجليزية)</Label>
                  <Input defaultValue="EduMaster International Institute" className="h-14 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500 transition-all font-bold ltr" />
                </div>
                <div className="space-y-3">
                  <Label className="text-sm font-black text-slate-900">البريد الرسمي</Label>
                  <Input defaultValue="contact@edumaster.com" className="h-14 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500 transition-all font-bold ltr" />
                </div>
                <div className="space-y-3">
                  <Label className="text-sm font-black text-slate-900">سنة التأسيس</Label>
                  <Input defaultValue="2012" className="h-14 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-indigo-500 transition-all font-bold ltr" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-2xl shadow-indigo-50/50 rounded-[48px] bg-white ring-1 ring-slate-100 overflow-hidden">
             <CardHeader className="p-10 pb-6 border-b border-slate-50">
                <CardTitle className="text-2xl font-black flex items-center gap-3">
                  <ShieldCheck className="text-indigo-600" /> إعدادات الخصوصية والأمان
                </CardTitle>
                <CardDescription className="text-slate-400 font-bold mt-1">إصدار الشهادات، التوثيق الثنائي، وتشفير البيانات.</CardDescription>
              </CardHeader>
              <CardContent className="p-10 space-y-10">
                {[
                  { title: 'تفعيل التوثيق الثنائي (2FA)', desc: 'إجبار المشرفين على استخدام رمز التحقق عبر الجوال.', icon: Smartphone },
                  { title: 'تقارير الأداء الأسبوعية', desc: 'إرسال ملخص أداء الطلاب تلقائياً إلىياء الأمور.', icon: Mail },
                  { title: 'النسخ الاحتياطي السحابي', desc: 'مزامنة البيانات تلقائياً كل ٢٤ ساعة مع Google Cloud.', icon: Cloud },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                        <item.icon size={20} />
                      </div>
                      <div>
                        <p className="font-black text-[#0f172a]">{item.title}</p>
                        <p className="text-sm text-slate-400 font-bold">{item.desc}</p>
                      </div>
                    </div>
                    <Switch defaultChecked={i !== 1} />
                  </div>
                ))}
              </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
           <Card className="border-none shadow-2xl shadow-indigo-50/50 rounded-[48px] bg-[#0f172a] text-white overflow-hidden">
              <CardHeader className="p-10 pb-6">
                 <CardTitle className="text-2xl font-black flex items-center gap-3 text-amber-500">
                    <Palette /> المظهر والهوية
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-10 pt-0 space-y-8">
                 <div className="space-y-4">
                    <p className="text-sm font-black text-slate-400 uppercase tracking-widest">اللون الأساسي للنظام</p>
                    <div className="flex gap-3">
                       {['#0f172a', '#4f46e5', '#f59e0b', '#10b981'].map(color => (
                         <div key={color} style={{ backgroundColor: color }} className="w-10 h-10 rounded-xl cursor-pointer ring-2 ring-white/10 hover:ring-white transition-all"></div>
                       ))}
                    </div>
                 </div>
                 <div className="space-y-4">
                    <p className="text-sm font-black text-slate-400 uppercase tracking-widest">نمط الواجهة</p>
                    <div className="grid grid-cols-2 gap-3">
                       <div className="bg-white/10 p-4 rounded-2xl border border-white/10 flex flex-col items-center gap-2 cursor-pointer hover:bg-white/20 transition-all">
                          <Layout size={24} />
                          <span className="text-xs font-bold">عصري</span>
                       </div>
                       <div className="bg-white/5 p-4 rounded-2xl border border-transparent flex flex-col items-center gap-2 opacity-50">
                          <Layout size={24} />
                          <span className="text-xs font-bold">كلاسيكي</span>
                       </div>
                    </div>
                 </div>
              </CardContent>
           </Card>

           <Card className="border-none shadow-2xl shadow-indigo-50/50 rounded-[48px] bg-white ring-1 ring-slate-100 overflow-hidden">
              <CardHeader className="p-10 pb-6">
                 <CardTitle className="text-2xl font-black flex items-center gap-3 text-emerald-600">
                    <Database /> حالة الاتصال
                 </CardTitle>
              </CardHeader>
              <CardContent className="p-10 pt-0">
                 <div className="p-6 bg-emerald-50 rounded-[32px] border border-emerald-100 flex items-center gap-4">
                    <div className="w-4 h-4 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
                    <div>
                       <p className="font-black text-emerald-700">قاعدة البيانات متصلة</p>
                       <p className="text-xs text-emerald-600/70 font-bold">آخر استجابة: ٢٤ ملي ثانية</p>
                    </div>
                 </div>
              </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
