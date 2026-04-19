/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { User, UserRole } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
}

const MOCK_USERS: Record<UserRole, User> = {
  admin: { id: '1', name: 'Alex Admin', email: 'admin@edumaster.com', role: 'admin', avatar: 'https://picsum.photos/seed/admin/200' },
  manager: { id: '2', name: 'Maria Manager', email: 'manager@edumaster.com', role: 'manager', avatar: 'https://picsum.photos/seed/manager/200' },
  academic: { id: '3', name: 'Arthur Academic', email: 'academic@edumaster.com', role: 'academic', avatar: 'https://picsum.photos/seed/academic/200' },
  registrar: { id: '4', name: 'Regina Registrar', email: 'registrar@edumaster.com', role: 'registrar', avatar: 'https://picsum.photos/seed/registrar/200' },
  finance: { id: '5', name: 'Finn Finance', email: 'finance@edumaster.com', role: 'finance', avatar: 'https://picsum.photos/seed/finance/200' },
  teacher: { id: '6', name: 'Tom Teacher', email: 'teacher@edumaster.com', role: 'teacher', avatar: 'https://picsum.photos/seed/teacher/200' },
  student: { id: '7', name: 'Sam Student', email: 'student@edumaster.com', role: 'student', avatar: 'https://picsum.photos/seed/student/200' },
  parent: { id: '8', name: 'Paula Parent', email: 'parent@edumaster.com', role: 'parent', avatar: 'https://picsum.photos/seed/parent/200' },
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (role) => set({ user: MOCK_USERS[role], isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
