import { Download, LogOut, RotateCcw, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';

export function AdminSettingsPage() {
  const { currentUser, users, products, reviews, resetDemoData, logout, notify } =
    usePortal();
  const navigate = useNavigate();
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const handleExportJson = () => {
    const snapshot = {
      exportedAt: new Date().toISOString(),
      users: users.map(({ password: _p, ...safe }) => safe),
      products,
      reviews,
    };
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `customer-feedback-portal-export-${
      new Date().toISOString().split('T')[0]
    }.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify('success', 'Data exported', 'JSON snapshot downloaded to your device.');
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Admin Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage your administrator session, export stored portal records, or reset the
          demonstration dataset.
        </p>
      </div>

      {/* Admin Session Info */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-900 text-white">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                {currentUser?.name}
              </h2>
              <p className="text-sm text-slate-500">
                {currentUser?.email} · Administrator
              </p>
              <p className="mt-0.5 text-xs text-slate-400 tabular-nums">
                Active since {formatShortDate(currentUser?.createdAt ?? '')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <LogOut size={15} />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      {/* LocalStorage & Demo Reset */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Export Stored Data
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Download a JSON snapshot of all customers (passwords omitted), products, and
              reviews currently persisted in browser localStorage.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Download size={15} />
            <span>Export JSON</span>
          </button>
        </div>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Reset Demo Data</h2>
            <p className="mt-1 text-sm text-slate-600">
              Restore the initial demonstration dataset (11 customers, 12 products and
              services, 28 reviews, and sample administrator responses). Any custom reviews
              or products added in this browser will be overwritten.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 whitespace-nowrap shrink-0"
          >
            <RotateCcw size={15} />
            <span>Reset Demo Data</span>
          </button>
        </div>
      </section>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset Demonstration Data"
        description="This will replace all current products, reviews, and registered customer accounts in browser localStorage with the original sample dataset."
        confirmLabel="Reset Demo Data"
        destructive
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          resetDemoData();
          setConfirmResetOpen(false);
        }}
      />
    </div>
  );
}
