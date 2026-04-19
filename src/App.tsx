/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './modules/auth/LoginPage';
import { AppShell } from './components/layout/AppShell';

// Lazy load modules (Simulated for this demo with direct imports for speed)
import AdminDashboard from './modules/admin/AdminDashboard';
import UserManagement from './modules/admin/UserManagement';
import RoleManagement from './modules/admin/RoleManagement';
import AuditLogs from './modules/admin/AuditLogs';
import GeneralSettings from './modules/admin/GeneralSettings';
import FinanceInvoices from './modules/finance/FinanceInvoices';
import StudentDirectory from './modules/registrar/StudentDirectory';
import CourseCatalog from './modules/academic/CourseCatalog';
import TeacherDashboard from './modules/teacher/TeacherDashboard';
import StudentDashboard from './modules/student/StudentDashboard';
import ManagerDashboard from './modules/manager/ManagerDashboard';
import ParentDashboard from './modules/parent/ParentDashboard';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      {/* Protected Routes */}
      <Route path="/" element={<AppShell><Navigate to="/login" replace /></AppShell>} />
      
      {/* Admin */}
      <Route path="/admin/dashboard" element={<AppShell><AdminDashboard /></AppShell>} />
      <Route path="/admin/users" element={<AppShell><UserManagement /></AppShell>} />
      <Route path="/admin/roles" element={<AppShell><RoleManagement /></AppShell>} />
      <Route path="/admin/logs" element={<AppShell><AuditLogs /></AppShell>} />
      <Route path="/admin/settings" element={<AppShell><GeneralSettings /></AppShell>} />

      {/* Manager */}
      <Route path="/manager/dashboard" element={<AppShell><ManagerDashboard /></AppShell>} />
      <Route path="/manager/reports" element={<AppShell><ManagerDashboard /></AppShell>} />
      <Route path="/manager/approvals" element={<AppShell><ManagerDashboard /></AppShell>} />

      {/* Finance */}
      <Route path="/finance/invoices" element={<AppShell><FinanceInvoices /></AppShell>} />
      <Route path="/finance/summary" element={<AppShell><FinanceInvoices /></AppShell>} />
      
      {/* Registrar */}
      <Route path="/registrar/students" element={<AppShell><StudentDirectory /></AppShell>} />
      
      {/* Academic */}
      <Route path="/academic/courses" element={<AppShell><CourseCatalog /></AppShell>} />
      
      {/* Teacher */}
      <Route path="/teacher/dashboard" element={<AppShell><TeacherDashboard /></AppShell>} />
      
      {/* Student */}
      <Route path="/student/dashboard" element={<AppShell><StudentDashboard /></AppShell>} />
      
      {/* Parent */}
      <Route path="/parent/dashboard" element={<AppShell><ParentDashboard /></AppShell>} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
