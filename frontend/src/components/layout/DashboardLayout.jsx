import { useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  FolderGit2,
  Briefcase,
  MessageSquare,
  User,
  Bell,
  Settings,
  ShieldCheck,
  Search,
  Sun,
  Moon,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useData } from '../../context/DataContext';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/events', label: 'Events', icon: Calendar },
  { to: '/study-hub', label: 'Study Hub', icon: BookOpen },
  { to: '/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/opportunities', label: 'Opportunities', icon: Briefcase },
  { to: '/community', label: 'Community', icon: MessageSquare },
  { to: '/profile', label: 'My Profile', icon: User },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function DashboardLayout() {
  const { currentUser, logout } = useAuth();
  const { dark, toggleTheme } = useTheme();
  const { events, resources, projects, opportunities, notifications } = useData();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const unreadCount = useMemo(
    () =>
      notifications.filter((n) => n.userId === currentUser?.id && !n.read).length,
    [notifications, currentUser]
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    events
      .filter((e) => e.title.toLowerCase().includes(q) || e.category.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((e) => results.push({ label: e.title, type: 'Event', to: `/events/${e.id}` }));
    resources
      .filter((r) => r.title.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q))
      .slice(0, 3)
      .forEach((r) => results.push({ label: r.title, type: 'Study Hub', to: '/study-hub' }));
    projects
      .filter((p) => p.title.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((p) => results.push({ label: p.title, type: 'Project', to: '/projects' }));
    opportunities
      .filter((o) => o.title.toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((o) => results.push({ label: o.title, type: 'Opportunity', to: '/opportunities' }));
    return results;
  }, [searchQuery, events, resources, projects, opportunities]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-[#F8F7FC] dark:bg-[#13121D]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 bg-white dark:bg-[#1B1929] border-r border-[#25233A]/10 dark:border-white/10 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-6 flex items-center justify-between border-b border-[#25233A]/10 dark:border-white/10">
          <Link to="/" className="text-lg font-bold tracking-tight text-[#25233A] dark:text-white">
            Campus<span className="text-[#8064E9]">X</span>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-[#858398]"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Dashboard">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9]'
                    : 'text-[#858398] hover:text-[#25233A] dark:hover:text-white hover:bg-[#F8F7FC] dark:hover:bg-white/5'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <span>{label}</span>
              </span>
              {to === '/notifications' && unreadCount > 0 && (
                <span className="px-1.5 py-0.5 text-xs rounded-full bg-[#8064E9] text-white">
                  {unreadCount}
                </span>
              )}
            </NavLink>
          ))}

          {currentUser?.role === 'ADMIN' && (
            <NavLink
              to="/admin"
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors mt-4 ${
                  isActive
                    ? 'bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9]'
                    : 'text-[#858398] hover:text-[#25233A] dark:hover:text-white hover:bg-[#F8F7FC] dark:hover:bg-white/5'
                }`
              }
            >
              <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={1.5} />
              <span>Admin Panel</span>
            </NavLink>
          )}
        </nav>

        <div className="p-4 border-t border-[#25233A]/10 dark:border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] flex items-center justify-center text-xs font-semibold">
              {currentUser?.avatarInitials || 'CX'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium truncate text-[#25233A] dark:text-[#F4F3FA]">
                {currentUser?.fullName}
              </p>
              <p className="text-xs text-[#858398] truncate">
                {currentUser?.role === 'ADMIN' ? 'Administrator' : `${currentUser?.branch} • ${currentUser?.academicYear}`}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[#858398] hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-20 h-16 px-4 sm:px-6 bg-white/90 dark:bg-[#1B1929]/90 backdrop-blur border-b border-[#25233A]/10 dark:border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1 max-w-md relative">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[#858398] hover:bg-[#F0ECFF] dark:hover:bg-white/10"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-[#858398] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search events, notes, projects..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#8064E9]/40"
              />
              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-[#1B1929] border border-[#25233A]/10 dark:border-white/10 rounded-xl shadow-card py-2 z-30">
                  {searchResults.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSearchQuery('');
                        navigate(item.to);
                      }}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-[#F0ECFF] dark:hover:bg-white/5 flex items-center justify-between"
                    >
                      <span className="truncate text-[#25233A] dark:text-[#F4F3FA]">{item.label}</span>
                      <span className="text-xs text-[#8064E9] ml-2 shrink-0">{item.type}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-[#858398] hover:text-[#25233A] dark:hover:text-white hover:bg-[#F0ECFF] dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle color theme"
            >
              {dark ? <Sun className="w-4 h-4" strokeWidth={1.5} /> : <Moon className="w-4 h-4" strokeWidth={1.5} />}
            </button>
            <Link
              to="/notifications"
              className="relative p-2 rounded-lg text-[#858398] hover:text-[#25233A] dark:hover:text-white hover:bg-[#F0ECFF] dark:hover:bg-white/10 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" strokeWidth={1.5} />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#8064E9]" />
              )}
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
