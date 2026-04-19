/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  CreditCard, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  LogOut,
  Bell,
  Search,
  School,
  UserCircle,
  ShieldCheck,
  ClipboardList,
  GraduationCap,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore } from '@/store/useAuthStore';
import { useNavigate, useLocation, Link } from 'react-router-dom';

const MOCK_NOTIFICATIONS = [
  { id: 1, title: 'تم تسجيل طالب جديد', desc: 'أحمد محمد انضم للصف العاشر', time: 'منذ 5 دقائق', read: false },
  { id: 2, title: 'فاتورة متأخرة', desc: 'فاتورة INV-2024-003 تجاوزت موعد السداد', time: 'منذ ساعة', read: false },
  { id: 3, title: 'تم تحديث الجدول', desc: 'تم تعديل جدول الحصص ليوم الأحد', time: 'منذ 3 ساعات', read: true },
  { id: 4, title: 'طلب موافقة جديد', desc: 'يحتاج طلب إجازة المعلم توم للمراجعة', time: 'أمس', read: true },
];

const Sidebar = ({ collapsed, setCollapsed }: { collapsed: boolean; setCollapsed: (val: boolean) => void }) => {
  const { user } = useAuthStore();
  const location = useLocation();
  const role = user?.role || 'student';

  const menuItems: any = {
    admin: [
      { id: 'dash', title: 'لوحة القيادة', icon: LayoutDashboard, href: '/admin/dashboard' },
      { id: 'users', title: 'إدارة المستخدمين', icon: Users, href: '/admin/users' },
      { id: 'roles', title: 'الأدوار والصلاحيات', icon: ShieldCheck, href: '/admin/roles' },
      { id: 'logs', title: 'سجلات المراجعة', icon: ClipboardList, href: '/admin/logs' },
      { id: 'settings', title: 'الإعدادات العامة', icon: Settings, href: '/admin/settings' },
    ],
    manager: [
      { id: 'dash', title: 'نظرة عامة (KPI)', icon: LayoutDashboard, href: '/manager/dashboard' },
      { id: 'reports', title: 'التقارير الاستراتيجية', icon: ClipboardList, href: '/manager/reports' },
      { id: 'approvals', title: 'نظام الموافقات', icon: ShieldCheck, href: '/manager/approvals' },
    ],
    academic: [
      { id: 'courses', title: 'كتالوج الدورات', icon: BookOpen, href: '/academic/courses' },
      { id: 'batches', title: 'إدارة المجموعات', icon: Users, href: '/academic/batches' },
      { id: 'calendar', title: 'التقويم الأكاديمي', icon: Calendar, href: '/academic/calendar' },
    ],
    registrar: [
      { id: 'students', title: 'سجل الطلاب', icon: GraduationCap, href: '/registrar/students' },
      { id: 'enrollments', title: 'مركز التسجيل', icon: ClipboardList, href: '/registrar/enrollments' },
      { id: 'rooms', title: 'حجز القاعات', icon: Calendar, href: '/registrar/rooms' },
    ],
    finance: [
      { id: 'invoices', title: 'الفواتير والرسوم', icon: CreditCard, href: '/finance/invoices' },
      { id: 'expenses', title: 'المصاريف', icon: ClipboardList, href: '/finance/expenses' },
      { id: 'summary', title: 'الملخص المالي', icon: LayoutDashboard, href: '/finance/summary' },
    ],
    teacher: [
      { id: 'dash', title: 'لوحة المعلم', icon: LayoutDashboard, href: '/teacher/dashboard' },
      { id: 'schedule', title: 'جدول الحصص', icon: Calendar, href: '/teacher/schedule' },
      { id: 'classes', title: 'صفوفي', icon: BookOpen, href: '/teacher/classes' },
    ],
    student: [
      { id: 'dash', title: 'لوحة الطالب', icon: LayoutDashboard, href: '/student/dashboard' },
      { id: 'courses', title: 'دوراتي التعليمية', icon: BookOpen, href: '/student/courses' },
      { id: 'finance', title: 'المالية والمدفوعات', icon: CreditCard, href: '/student/finance' },
    ],
    parent: [
      { id: 'dash', title: 'نظرة عامة', icon: LayoutDashboard, href: '/parent/dashboard' },
    ],
  };

  const currentMenu = menuItems[role] || [];

  return (
    <aside className={cn(
      "h-screen bg-[#0f172a] transition-all duration-300 flex flex-col z-20 sticky top-0",
      collapsed ? "w-20" : "w-72"
    )}>
      <div className="p-4 flex items-center justify-between h-20 border-b border-white/5 overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="bg-amber-500 text-[#0f172a] p-2 rounded-xl flex-shrink-0 shadow-lg shadow-amber-500/20">
            <School size={24} strokeWidth={2.5} />
          </div>
          {!collapsed && <span className="font-bold text-xl tracking-tight text-white truncate">إيدو ماستر</span>}
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-2 overflow-y-auto custom-scrollbar">
        {currentMenu.map((item: any) => {
          const isActive = location.pathname.startsWith(item.href);
          return (
            <Link 
              key={item.id} 
              to={item.href}
              className={cn(
                "flex items-center gap-3 p-3.5 rounded-2xl transition-all duration-300 group no-underline relative overflow-hidden",
                isActive 
                  ? "bg-amber-500 text-[#0f172a] shadow-xl shadow-amber-500/10" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon size={22} className={cn("flex-shrink-0", isActive ? "text-[#0f172a]" : "text-slate-500 group-hover:text-amber-500")} strokeWidth={isActive ? 2.5 : 2} />
              {!collapsed && <span className="font-bold tracking-tight">{item.title}</span>}
              {isActive && !collapsed && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#0f172a] rounded-l-full"></div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/5">
        <Button 
          variant="ghost" 
          onClick={() => setCollapsed(!collapsed)}
          className="w-full h-12 flex items-center justify-center rounded-2xl bg-white/5 hover:bg-white/10 text-white transition-all"
        >
          {collapsed ? <ChevronLeft size={20} /> : <div className="flex items-center gap-3 w-full"><ChevronRight size={20} /> <span className="font-bold">تصغير القائمة</span></div>}
        </Button>
      </div>
    </aside>
  );
};

const Header = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [rtl, setRtl] = useState(true);
  const [showNotif, setShowNotif] = useState(false);
  const [showUser, setShowUser] = useState(false);

  useEffect(() => {
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    document.documentElement.lang = rtl ? 'ar' : 'en';
  }, [rtl]);

  useEffect(() => {
    const close = () => { setShowNotif(false); setShowUser(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  return (
    <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-50 shadow-sm shadow-slate-200/50">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-96 max-w-full hidden md:block group">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-amber-500 transition-colors" size={20} />
          <input
            type="text"
            placeholder="ابحث عن سجلات، طلاب، فواتير..."
            className="w-full bg-slate-50 border border-transparent rounded-2xl py-3 pr-12 pl-4 text-sm focus:bg-white focus:border-amber-500/30 focus:ring-4 focus:ring-amber-500/5 transition-all outline-none font-medium"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <Button
          variant="ghost"
          onClick={() => setRtl(!rtl)}
          className="flex items-center gap-2 rounded-2xl h-11 px-4 hover:bg-amber-50 hover:text-amber-700 transition-all font-bold text-slate-600"
        >
          <Globe size={18} />
          <span>{rtl ? 'English' : 'العربية'}</span>
        </Button>

        {/* Notifications */}
        <div className="relative" onMouseDown={e => e.stopPropagation()}>
          <Button
            variant="ghost" size="icon"
            className="relative text-slate-500 hover:bg-slate-50 h-11 w-11 rounded-2xl"
            onClick={() => { setShowNotif(v => !v); setShowUser(false); }}
          >
            <Bell size={22} />
            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-white"></span>
          </Button>
          {showNotif && (
            <div className="absolute top-14 left-0 w-80 bg-white rounded-3xl shadow-2xl border border-slate-100 p-3 z-50">
              <div className="flex items-center justify-between px-1 mb-2">
                <span className="font-black text-lg text-slate-900">الإشعارات</span>
                <span className="text-xs font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                  {MOCK_NOTIFICATIONS.filter(n => !n.read).length} جديد
                </span>
              </div>
              <div className="h-px bg-slate-100 mb-2" />
              {MOCK_NOTIFICATIONS.map(n => (
                <div key={n.id} className={cn('rounded-2xl py-3 px-3 flex flex-col gap-0.5 mb-1 cursor-pointer', !n.read ? 'bg-amber-50 hover:bg-amber-100' : 'hover:bg-slate-50')}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">{n.title}</span>
                    {!n.read && <span className="w-2 h-2 bg-amber-500 rounded-full"></span>}
                  </div>
                  <span className="text-xs text-slate-500">{n.desc}</span>
                  <span className="text-[10px] text-slate-400">{n.time}</span>
                </div>
              ))}
              <div className="h-px bg-slate-100 my-2" />
              <button className="w-full text-center text-sm font-bold text-amber-600 hover:bg-amber-50 rounded-2xl py-2.5 transition-colors">
                عرض كل الإشعارات
              </button>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="relative" onMouseDown={e => e.stopPropagation()}>
          <Button
            variant="ghost"
            className="flex items-center gap-4 p-1 rounded-2xl h-14 hover:bg-slate-50 transition-all"
            onClick={() => { setShowUser(v => !v); setShowNotif(false); }}
          >
            <div className="text-left hidden lg:block mr-2">
              <p className="text-sm font-black text-slate-900 leading-none mb-1 text-right">{user?.name}</p>
              <p className="text-[10px] text-amber-600 uppercase tracking-widest font-black text-right">{user?.role === 'admin' ? 'مدير عام' : user?.role}</p>
            </div>
            <Avatar className="h-11 w-11 border-2 border-white shadow-md shadow-slate-200">
              <AvatarImage src={user?.avatar} />
              <AvatarFallback className="bg-[#0f172a] text-white font-bold">{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
          {showUser && (
            <div className="absolute top-16 left-0 w-64 bg-white rounded-3xl shadow-2xl border border-slate-100 p-3 z-50">
              <p className="font-black text-lg text-slate-900 px-1 mb-2">إعدادات الحساب</p>
              <div className="h-px bg-slate-100 mb-2" />
              <button className="w-full flex items-center gap-3 rounded-2xl py-3 px-3 hover:bg-slate-50 font-bold text-slate-700 transition-colors">
                <UserCircle className="h-5 w-5 text-slate-400" /> الملف الشخصي
              </button>
              <button className="w-full flex items-center gap-3 rounded-2xl py-3 px-3 hover:bg-slate-50 font-bold text-slate-700 transition-colors">
                <Settings className="h-5 w-5 text-slate-400" /> تفضيلات النظام
              </button>
              <div className="h-px bg-slate-100 my-2" />
              <button
                className="w-full flex items-center gap-3 rounded-2xl py-3 px-3 hover:bg-rose-50 font-bold text-rose-600 transition-colors"
                onClick={() => { logout(); navigate('/login'); }}
              >
                <LogOut className="h-5 w-5" /> تسجيل الخروج
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  return (
    <div className="flex min-h-screen bg-white font-sans text-slate-900">
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 p-8 lg:p-12 animate-in fade-in duration-700 bg-slate-50/30">
          {children}
        </main>
      </div>
    </div>
  );
}
