import {
  BarChart3,
  CheckSquare,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Package,
  Settings,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

export function AdminLayout() {
  const { currentUser, globalAnalytics, logout } = usePortal();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  const navItems = [
    { to: '/admin/dashboard', label: 'Admin Dashboard', Icon: LayoutDashboard },
    { to: '/admin/reviews', label: 'Review Management', Icon: ListChecks },
    {
      to: '/admin/moderation',
      label: 'Moderation Queue',
      Icon: CheckSquare,
      count: globalAnalytics.pendingReviews,
    },
    { to: '/admin/products', label: 'Products & Services', Icon: Package },
    { to: '/admin/customers', label: 'Customers', Icon: Users },
    { to: '/admin/analytics', label: 'Analytics & Ratings', Icon: BarChart3 },
    { to: '/admin/settings', label: 'Admin Settings', Icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-slate-900 text-slate-100 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2.5 text-sm font-bold text-white font-display whitespace-nowrap"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shrink-0">
              <ShieldCheck size={16} />
            </span>
            <span className="truncate">Admin Console</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav aria-label="Administrator navigation" className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.Icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon size={17} className="shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-xs font-semibold text-amber-300 tabular-nums">
                    {item.count}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-800 p-4">
          <div className="mb-3 min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {currentUser?.name}
            </p>
            <p className="truncate text-xs text-slate-400">{currentUser?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-700 whitespace-nowrap"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open administrator menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            >
              <Menu size={18} />
            </button>
            <span className="text-sm font-medium text-slate-600 truncate">
              Customer Feedback Portal · Administration
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/admin/moderation"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <CheckSquare size={14} />
              <span className="tabular-nums">
                Moderate ({globalAnalytics.pendingReviews} Pending)
              </span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
