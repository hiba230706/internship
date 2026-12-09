import { Menu, MessageSquareQuote, X } from 'lucide-react';
import { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';

export function PublicLayout() {
  const { currentUser } = usePortal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const primaryCtaTo = currentUser
    ? currentUser.role === 'admin'
      ? '/admin/dashboard'
      : '/customer/dashboard'
    : '/register';

  const primaryCtaLabel = currentUser
    ? currentUser.role === 'admin'
      ? 'Admin Console'
      : 'My Dashboard'
    : 'Create Account';

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white">
              <MessageSquareQuote size={17} aria-hidden="true" />
            </span>
            <span>Customer Feedback Portal</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="/#overview"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="/#recent-reviews"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Verified Reviews
            </a>
            <Link
              to="/login"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Customer Login
            </Link>
            <Link
              to="/admin/login"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Admin Login
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={primaryCtaTo}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
            >
              {primaryCtaLabel}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a href="/#overview" onClick={() => setMobileOpen(false)} className="py-1">
                Overview
              </a>
              <a href="/#recent-reviews" onClick={() => setMobileOpen(false)} className="py-1">
                Verified Reviews
              </a>
              <Link to="/login" onClick={() => setMobileOpen(false)} className="py-1">
                Customer Login
              </Link>
              <Link to="/admin/login" onClick={() => setMobileOpen(false)} className="py-1">
                Admin Login
              </Link>
              <Link
                to={primaryCtaTo}
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white"
              >
                {primaryCtaLabel}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <p>
            Customer Feedback Portal · Unified review, moderation, and analytics platform
            (browser localStorage demonstration mode).
          </p>
          <div className="flex items-center gap-5">
            <Link to="/login" className="hover:text-slate-800 whitespace-nowrap">
              Customer Portal
            </Link>
            <Link to="/admin/login" className="hover:text-slate-800 whitespace-nowrap">
              Administrator Portal
            </Link>
            <Link to="/register" className="hover:text-slate-800 whitespace-nowrap">
              Register
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
