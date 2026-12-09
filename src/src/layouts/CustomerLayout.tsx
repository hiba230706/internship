import {
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquarePlus,
  MessageSquareQuote,
  MessagesSquare,
  Package,
  Star,
  User,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

const CUSTOMER_NAV = [
  { to: '/customer/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/customer/products', label: 'Products & Services', Icon: Package },
  { to: '/customer/submit-review', label: 'Submit Review', Icon: MessageSquarePlus },
  { to: '/customer/my-reviews', label: 'My Reviews', Icon: Star },
  { to: '/customer/reviews', label: 'Customer Reviews', Icon: MessagesSquare },
  { to: '/customer/profile', label: 'Profile', Icon: User },
];

export function CustomerLayout() {
  const { currentUser, logout } = usePortal();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 lg:flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <Link
            to="/customer/dashboard"
            className="flex items-center gap-2.5 text-sm font-bold text-slate-900 font-display whitespace-nowrap"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white shrink-0">
              <MessageSquareQuote size={16} />
            </span>
            <span className="truncate">Customer Portal</span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav aria-label="Customer portal navigation" className="flex-1 space-y-1 p-3">
          {CUSTOMER_NAV.map((item) => {
            const Icon = item.Icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-50 text-blue-800'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`
                }
              >
                <Icon size={17} className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="mb-3 min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              {currentUser?.name}
            </p>
            <p className="truncate text-xs text-slate-500">{currentUser?.email}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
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
              aria-label="Open navigation menu"
              className="rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            >
              <Menu size={18} />
            </button>
            <span className="text-sm font-medium text-slate-600 truncate">
              Customer Feedback Portal
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/customer/submit-review"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              <MessageSquarePlus size={14} />
              <span>Write a Review</span>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
