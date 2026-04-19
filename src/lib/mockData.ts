/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const MOCK_DASHBOARD_STATS = {
  admin: [
    { label: 'إجمالي الإيرادات', value: '$45,231.89', change: 20.1, trend: 'up' },
    { label: 'إجمالي الطلاب', value: '2,350', change: 18.1, trend: 'up' },
    { label: 'أعضاء هيئة التدريس', value: '145', change: 19, trend: 'up' },
    { label: 'الدورات النشطة', value: '42', change: 12, trend: 'up' },
  ],
  finance: [
    { label: 'فواتير معلقة', value: '12', change: -2, trend: 'down' },
    { label: 'إجمالي المحصل', value: '$12,450', change: 4.5, trend: 'up' },
    { label: 'مدفوعات متأخرة', value: '5', change: 1, trend: 'up' },
    { label: 'المصاريف الشهرية', value: '$3,200', change: -5.2, trend: 'down' },
  ],
};

export const MOCK_STUDENTS = [
  { id: 'STU001', name: 'أحمد محمد', email: 'ahmed@example.com', grade: 'الصف العاشر', status: 'نشط', enrollmentDate: '2023-09-15' },
  { id: 'STU002', name: 'سارة خالد', email: 'sara@example.com', grade: 'الصف الحادي عشر', status: 'نشط', enrollmentDate: '2023-09-20' },
  { id: 'STU003', name: 'عمر ياسين', email: 'omar@example.com', grade: 'الصف التاسع', status: 'غير نشط', enrollmentDate: '2023-08-10' },
  { id: 'STU004', name: 'ليلى إبراهيم', email: 'layla@example.com', grade: 'الصف الثاني عشر', status: 'نشط', enrollmentDate: '2023-09-01' },
];

export const MOCK_TEACHERS = [
  { id: 'TCH001', name: 'د. روبرت ويلسون', subject: 'الرياضيات المتقدمة', sessions: 24, rating: 4.8 },
  { id: 'TCH002', name: 'أ. سارة ميلر', subject: 'الفيزياء الحديثة', sessions: 18, rating: 4.9 },
  { id: 'TCH003', name: 'أ. محمد تشن', subject: 'علوم الحاسوب', sessions: 32, rating: 4.7 },
];

export const MOCK_COURSES = [
  { id: 'CSE101', title: 'الرياضيات المتقدمة', instructor: 'د. روبرت ويلسون', students: 45, type: 'علوم' },
  { id: 'CSE102', title: 'فيزياء الكوانتم', instructor: 'أ. سارة ميلر', students: 28, type: 'علوم' },
  { id: 'CSE103', title: 'الفنون الحديثة', instructor: 'أ. إيلينا جيلبرت', students: 35, type: 'فنون' },
  { id: 'CSE104', title: 'مبادئ الاقتصاد', instructor: 'أ. جون سميث', students: 52, type: 'أعمال' },
];

export const MOCK_INVOICES = [
  { id: 'INV-2024-001', student: 'أحمد محمد', amount: 1200, status: 'مدفوع', date: '2024-03-01' },
  { id: 'INV-2024-002', student: 'سارة خالد', amount: 850, status: 'معلق', date: '2024-03-05' },
  { id: 'INV-2024-003', student: 'ليلى إبراهيم', amount: 1100, status: 'متأخر', date: '2024-02-15' },
];
