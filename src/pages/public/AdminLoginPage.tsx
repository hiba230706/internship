import { ArrowRight, KeyRound, ShieldAlert, ShieldCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';

export function AdminLoginPage() {
  const { currentUser, loginAdmin } = usePortal();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (currentUser) {
    return (
      <Navigate
        to={currentUser.role === 'admin' ? '/admin/dashboard' : '/customer/dashboard'}
        replace
      />
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your administrator email address.');
      return;
    }
    if (!password) {
      setError('Please enter your administrator password.');
      return;
    }

    const result = loginAdmin(email, password);
    if (!result.ok) {
      setError(result.error ?? 'Administrator authentication failed.');
      return;
    }
    navigate('/admin/dashboard', { replace: true });
  };

  const fillDemoAdmin = () => {
    setEmail('admin@example.com');
    setPassword('admin123');
    setError('');
  };

  return (
    <div className="mx-auto flex max-w-5xl items-center justify-center px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid w-full overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12">
        <div className="p-6 sm:p-10 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
            <ShieldCheck size={15} className="text-blue-700" />
            <span>Administrator Portal</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Sign in to moderate pending reviews, publish official responses, manage the product
            catalog, and inspect customer satisfaction analytics.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
            >
              <ShieldAlert size={17} className="mt-0.5 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-medium text-slate-800"
              >
                Admin email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-slate-800"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter administrator password"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <span>Log In to Admin Console</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 text-sm text-slate-600">
            <Link to="/login" className="font-medium text-blue-700 hover:underline">
              Customer Login
            </Link>
            <Link to="/" className="text-xs text-slate-500 hover:text-slate-800 hover:underline">
              Back to Welcome Page
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between border-t border-slate-200 bg-slate-900 p-6 text-slate-100 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-300">
              <KeyRound size={15} />
              <span>Demo Administrator Credentials</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Administrator accounts are preconfigured and isolated from customer self-registration.
            </p>

            <div className="mt-4 rounded-lg border border-slate-700 bg-slate-800/80 p-4 font-mono text-xs text-slate-200">
              <div className="flex justify-between gap-2">
                <span className="text-slate-400">Admin Email:</span>
                <span className="font-semibold text-white">admin@example.com</span>
              </div>
              <div className="mt-1.5 flex justify-between gap-2">
                <span className="text-slate-400">Password:</span>
                <span className="font-semibold text-white">admin123</span>
              </div>
            </div>

            <button
              type="button"
              onClick={fillDemoAdmin}
              className="mt-4 w-full rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Fill Demo Admin Credentials
            </button>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-400">
            Demonstration-only authentication stored in browser localStorage. Customers cannot
            register as administrators or access admin routes.
          </p>
        </div>
      </div>
    </div>
  );
}
