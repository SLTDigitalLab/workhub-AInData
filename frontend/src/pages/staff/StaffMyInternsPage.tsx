import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  GraduationCap,
  CheckCircle2,
  Clock,
  Search,
  RefreshCw,
  UserCheck,
  Mail,
  Phone,
} from 'lucide-react';
import {
  DashboardLayout,
  PageHeader,
  type UserDisplayInfo,
} from '../../components/layout/DashboardLayout';
import {
  Card,
  Button,
  Badge,
  EmptyState,
} from '../../components/common';
import { useAuth } from '../../hooks/useAuth';
import { STAFF_NAVIGATION } from '../../config/staffNavigation';
import { API_BASE_URL } from '../../config/api';

interface SupervisedIntern {
  _id: string;
  userId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  internRole?: string;
  inspNumber?: string;
  internshipStartDate?: string;
  internshipEndDate?: string;
  designation?: string;
  department?: string;
  accountStatus: string;
  supervisorId?: string;
  supervisorName?: string;
  createdAt?: string;
}

export default function StaffMyInternsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [interns, setInterns] = useState<SupervisedIntern[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const fetchMyInterns = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/users?role=INTERN`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && Array.isArray(data.users)) {
        const myInterns = data.users.filter(
          (u: SupervisedIntern) => !user?.userId || u.supervisorId === user.userId
        );
        setInterns(myInterns);
      }
    } catch (err) {
      console.error('Failed to load supervised interns:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMyInterns();
  }, [user?.userId]);

  const filteredInterns = useMemo(() => {
    return interns.filter((intern) => {
      const matchesStatus = statusFilter === 'ALL' || intern.accountStatus === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        intern.fullName?.toLowerCase().includes(q) ||
        intern.userId?.toLowerCase().includes(q) ||
        intern.email?.toLowerCase().includes(q) ||
        (intern.internRole || intern.designation || '').toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [interns, searchQuery, statusFilter]);

  const totalCount = interns.length;
  const activeCount = interns.filter((i) => i.accountStatus === 'ACTIVE').length;
  const pendingCount = interns.filter((i) => i.accountStatus === 'PENDING').length;

  const userDisplay: UserDisplayInfo = {
    name: user?.fullName || 'Permanent Staff (Supervisor)',
    email: user?.email || 'staff@aidata.com',
    roleLabel: 'Supervisor',
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <DashboardLayout
      navigation={STAFF_NAVIGATION}
      user={userDisplay}
      onLogoutClick={handleLogout}
      onProfileClick={() => navigate('/staff/profile')}
    >
      <div className="space-y-6">
        <PageHeader
          title="My Supervised Interns"
          description="View and manage interns registered under your supervision, and assign them to your projects."
          breadcrumbs={[
            { label: 'Staff Workspace', path: '/staff/dashboard' },
            { label: 'My Interns' },
          ]}
          actions={
            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={fetchMyInterns}
                leftIcon={<RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />}
              >
                Refresh
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate('/staff/assignments')}
                leftIcon={<UserCheck className="w-4 h-4" />}
              >
                Assign to Project
              </Button>
            </div>
          }
        />

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total My Interns</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-0.5">{totalCount}</p>
            </div>
          </Card>

          <Card className="p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Active Interns</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-0.5">{activeCount}</p>
            </div>
          </Card>

          <Card className="p-5 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Verification</p>
              <p className="text-2xl font-extrabold text-slate-900 mt-0.5">{pendingCount}</p>
            </div>
          </Card>
        </div>

        {/* Search & Filter */}
        <Card className="p-4">
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by intern name, ID, email, or track..."
                className="w-full h-10 pl-10 pr-4 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-hidden focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 px-3.5 text-sm rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-hidden focus:border-blue-500 cursor-pointer"
            >
              <option value="ALL">All Statuses</option>
              <option value="ACTIVE">Active</option>
              <option value="PENDING">Pending</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          </div>
        </Card>

        {/* Interns Table */}
        <Card className="overflow-hidden">
          {isLoading ? (
            <div className="p-10 text-center text-sm text-slate-500">Loading your supervised interns...</div>
          ) : filteredInterns.length === 0 ? (
            <div className="p-8">
              <EmptyState
                icon={<GraduationCap className="w-8 h-8 text-blue-500" />}
                title="No interns found"
                description={
                  interns.length === 0
                    ? 'No interns have registered under your supervision yet. When an intern registers and selects you as their supervisor, they will appear here.'
                    : 'No interns match your current search or status filter.'
                }
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    <th className="py-3.5 px-4">Intern</th>
                    <th className="py-3.5 px-4">InSP & Period</th>
                    <th className="py-3.5 px-4">Track / Role</th>
                    <th className="py-3.5 px-4">Contact</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredInterns.map((intern) => (
                    <tr key={intern._id || intern.userId} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900">{intern.fullName}</div>
                        <div className="text-xs font-mono text-slate-500">{intern.userId}</div>
                      </td>
                      <td className="py-3.5 px-4 space-y-0.5 text-xs">
                        <div className="font-mono font-semibold text-slate-800">
                          {intern.inspNumber || '—'}
                        </div>
                        <div className="text-slate-500">
                          {intern.internshipStartDate && intern.internshipEndDate
                            ? `${intern.internshipStartDate} → ${intern.internshipEndDate}`
                            : 'Dates not set'}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant="blue" size="sm">
                          {intern.internRole || intern.designation || 'Intern Trainee'}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4 space-y-0.5 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-slate-400" />
                          <span>{intern.email}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-slate-400" />
                          <span className="font-mono">{intern.phoneNumber}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge
                          variant={
                            intern.accountStatus === 'ACTIVE'
                              ? 'success'
                              : intern.accountStatus === 'PENDING'
                                ? 'warning'
                                : 'neutral'
                          }
                          size="sm"
                          dot
                        >
                          {intern.accountStatus}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Button
                          variant="secondary"
                          size="sm"
                          disabled={intern.accountStatus !== 'ACTIVE'}
                          onClick={() => navigate('/staff/assignments')}
                          leftIcon={<UserCheck className="w-3.5 h-3.5" />}
                        >
                          Assign
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </DashboardLayout>
  );
}
