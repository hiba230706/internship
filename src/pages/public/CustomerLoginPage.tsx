import { ArrowRight, KeyRound, ShieldAlert, UserCheck } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { usePortal } from '../../context/PortalContext';

export function CustomerLoginPage() {
  const { currentUser, loginCustomer } = usePortal();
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
      setError('Please enter your email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    const result = loginCustomer(email, password);
    if (!result.ok) {
      setError(result.error ?? 'Unable to sign in.');
      return;
    }
    navigate('/customer/dashboard', { replace: true });
  };

  const fillDemoCredentials = () => {
    setEmail('customer@example.com');
    setPassword('customer123');
    setError('');
  };

  return (
    <div className="mx-auto flex max-w-5xl items-center justify-center px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid w-full overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12">
        <div className="p-6 sm:p-10 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-medium text-blue-700">
            <UserCheck size={15} />
            <span>Customer Portal Authentication</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Sign in as a Customer
          </h1>
          <p className="mt-1.5 text-sm text-slate-600">
            Access your dashboard, browse products and services, submit reviews, and monitor
            moderation progress.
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
                htmlFor="customer-email"
                className="block text-sm font-medium text-slate-800"
              >
                Email address
              </label>
              <input
                id="customer-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="customer-password"
                className="block text-sm font-medium text-slate-800"
              >
                Password
              </label>
              <input
                id="customer-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
            >
              <span>Log In to Customer Portal</span>
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 text-sm text-slate-600">
            <span>
              New customer?{' '}
              <Link
                to="/register"
                className="font-semibold text-blue-700 hover:underline"
              >
                Create an Account
              </Link>
            </span>
            <Link
              to="/admin/login"
              className="text-xs font-medium text-slate-500 hover:text-slate-800 hover:underline"
            >
              Switch to Administrator Login
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between border-t border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800">
              <KeyRound size={15} className="text-blue-700" />
              <span>Demo Customer Credentials</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Use the preloaded demonstration customer account to explore product reviews and
              submission workflows immediately.
            </p>

            <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4 font-mono text-xs text-slate-700">
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Email:</span>
                <span className="font-semibold text-slate-900">customer@example.com</span>
              </div>
              <div className="mt-1.5 flex justify-between gap-2">
                <span className="text-slate-500">Password:</span>
                <span className="font-semibold text-slate-900">customer123</span>
              </div>
            </div>

            <button
              type="button"
              onClick={fillDemoCredentials}
              className="mt-4 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
            >
              Fill Demo Customer Credentials
            </button>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            Note: Authentication is demonstration-only and persists session and account records
            in browser localStorage.
          </p>
        </div>
      </div>
    </div>
  );
}
