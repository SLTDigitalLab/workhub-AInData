import {
  LayoutDashboard,
  Users,
  FolderKanban,
  UserCheck,
  TrendingUp,
  History,
  User,
  ArrowRightLeft,
  GraduationCap,
} from 'lucide-react';
import type { NavSection } from '../components/layout/DashboardLayout';

export const STAFF_NAVIGATION: NavSection[] = [
  {
    title: 'Staff Workspace',
    items: [
      {
        id: 'staff-overview',
        label: 'Dashboard',
        path: '/staff/dashboard',
        icon: <LayoutDashboard className="w-4 h-4" />,
      },
      {
        id: 'staff-users',
        label: 'User Management',
        path: '/staff/users',
        icon: <Users className="w-4 h-4" />,
      },
      {
        id: 'staff-interns',
        label: 'My Interns',
        path: '/staff/interns',
        icon: <GraduationCap className="w-4 h-4" />,
      },
      {
        id: 'staff-projects',
        label: 'Projects Management',
        path: '/staff/projects',
        icon: <FolderKanban className="w-4 h-4" />,
      },
      {
        id: 'staff-assignments',
        label: 'Project Assignments',
        path: '/staff/assignments',
        icon: <UserCheck className="w-4 h-4" />,
      },
      {
        id: 'staff-offboarding',
        label: 'Offboarding & Handover',
        path: '/staff/offboarding',
        icon: <ArrowRightLeft className="w-4 h-4" />,
      },
    ],
  },
  {
    title: 'Monitoring',
    items: [
      {
        id: 'staff-progress',
        label: 'Programme Progress',
        path: '/staff/progress',
        icon: <TrendingUp className="w-4 h-4" />,
      },
      {
        id: 'staff-work-history',
        label: 'Team Work History',
        path: '/staff/work-history',
        icon: <History className="w-4 h-4" />,
      },
      {
        id: 'staff-profile',
        label: 'My Profile',
        path: '/staff/profile',
        icon: <User className="w-4 h-4" />,
      },
    ],
  },
];
