import { Eye, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { StatusBadge } from '../../components/common/StatusBadge';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';
import { User } from '../../types/portal';

export function AdminCustomersPage() {
  const { users, reviews, products } = usePortal();
  const [search, setSearch] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<User | null>(null);

  const productLookup = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products]
  );

  const customers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return users
      .filter((u) => u.role === 'customer')
      .filter((u) => {
        if (!query) return true;
        return (
          u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query)
        );
      })
      .map((u) => {
        const customerReviews = reviews.filter((r) => r.customerId === u.id);
        return {
          user: u,
          totalReviews: customerReviews.length,
          approvedCount: customerReviews.filter((r) => r.status === 'approved').length,
          pendingCount: customerReviews.filter((r) => r.status === 'pending').length,
          rejectedCount: customerReviews.filter((r) => r.status === 'rejected').length,
        };
      })
      .sort((a, b) => b.totalReviews - a.totalReviews);
  }, [users, reviews, search]);

  const selectedCustomerReviews = useMemo(() => {
    if (!selectedCustomer) return [];
    return reviews
      .filter((r) => r.customerId === selectedCustomer.id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [reviews, selectedCustomer]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Customer Management
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Inspect registered customer accounts and their review submission history.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            size={15}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers by name or email..."
            aria-label="Search customers"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {customers.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-semibold text-slate-900">No customers found</p>
            <p className="mt-1 text-xs text-slate-500">
              No registered customers matched your search query.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3">Customer Name</th>
                  <th className="px-5 py-3">Email Address</th>
                  <th className="px-5 py-3">Registered</th>
                  <th className="px-5 py-3 text-right">Reviews Submitted</th>
                  <th className="px-5 py-3 text-right">Approved / Pending</th>
                  <th className="px-5 py-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {customers.map((row) => (
                  <tr key={row.user.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-medium text-slate-900">
                      {row.user.name}
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{row.user.email}</td>
                    <td className="px-5 py-3.5 text-xs text-slate-500 tabular-nums">
                      {formatShortDate(row.user.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-right font-semibold text-slate-900 tabular-nums">
                      {row.totalReviews}
                    </td>
                    <td className="px-5 py-3.5 text-right text-xs text-slate-600 tabular-nums">
                      {row.approvedCount} approved · {row.pendingCount} pending
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedCustomer(row.user)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Eye size={13} />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {selectedCustomer.name}
                </h2>
                <p className="text-sm text-slate-600">{selectedCustomer.email}</p>
                <p className="mt-1 text-xs text-slate-500 tabular-nums">
                  Registered {formatShortDate(selectedCustomer.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCustomer(null)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100"
                aria-label="Close customer details"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5">
              <h3 className="text-sm font-semibold text-slate-900">
                Submitted Reviews ({selectedCustomerReviews.length})
              </h3>

              {selectedCustomerReviews.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500">
                  This customer has not submitted any reviews yet.
                </p>
              ) : (
                <div className="mt-3 space-y-3">
                  {selectedCustomerReviews.map((rev) => {
                    const product = productLookup.get(rev.productId);
                    return (
                      <div
                        key={rev.id}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-blue-700">
                            {product?.name ?? 'Catalog Item'}
                          </span>
                          <div className="flex items-center gap-2">
                            <StarRatingDisplay rating={rev.rating} />
                            <StatusBadge status={rev.status} />
                          </div>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-900">
                          {rev.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {rev.comment}
                        </p>
                        <p className="mt-2 text-xs text-slate-400 tabular-nums">
                          {formatShortDate(rev.createdAt)}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
