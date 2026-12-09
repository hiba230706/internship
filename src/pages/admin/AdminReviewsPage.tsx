import { CheckCircle2, Eye, Search, Trash2, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ReviewDetailModal } from '../../components/admin/ReviewDetailModal';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { StatusBadge } from '../../components/common/StatusBadge';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';
import { ModerationStatus } from '../../types/portal';

type SortMode = 'newest' | 'oldest' | 'highest' | 'lowest';

export function AdminReviewsPage() {
  const { reviews, products, moderateReview, deleteReview } = usePortal();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ModerationStatus>('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [productFilter, setProductFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState<SortMode>('newest');

  const [detailReviewId, setDetailReviewId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const productLookup = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products]
  );

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [products]
  );

  const filteredReviews = useMemo(() => {
    const query = search.trim().toLowerCase();
    return reviews
      .filter((r) => {
        const product = productLookup.get(r.productId);
        if (statusFilter !== 'all' && r.status !== statusFilter) return false;
        if (ratingFilter !== 'all' && r.rating !== Number(ratingFilter)) return false;
        if (productFilter !== 'all' && r.productId !== productFilter) return false;
        if (categoryFilter !== 'all' && product?.category !== categoryFilter) return false;
        if (query) {
          const hay = `${r.customerName} ${r.customerEmail} ${r.title} ${r.comment} ${
            product?.name ?? ''
          }`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === 'oldest') {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        if (sortBy === 'highest') {
          return b.rating - a.rating || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        return a.rating - b.rating || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [
    reviews,
    productLookup,
    search,
    statusFilter,
    ratingFilter,
    productFilter,
    categoryFilter,
    sortBy,
  ]);

  const activeReview = detailReviewId
    ? reviews.find((r) => r.id === detailReviewId) ?? null
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Review Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Search, filter, moderate, respond to, or remove customer reviews across the
          entire portal.
        </p>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div className="relative lg:col-span-2">
            <Search
              size={15}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search customer, email, title, product..."
              aria-label="Search all reviews"
              className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by moderation status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | ModerationStatus)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>

          <select
            aria-label="Filter by star rating"
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>

          <select
            aria-label="Filter by product or service"
            value={productFilter}
            onChange={(e) => setProductFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">All Products</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Showing {filteredReviews.length} of {reviews.length} reviews
          </span>

          <div className="flex items-center gap-3">
            <label htmlFor="admin-sort" className="text-xs text-slate-500">
              Sort by
            </label>
            <select
              id="admin-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              <option value="newest">Newest Date</option>
              <option value="oldest">Oldest Date</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Reviews Data Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {filteredReviews.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-sm font-semibold text-slate-900">
              No reviews match your criteria
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Adjust your search or filters to view submissions.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[920px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Product / Service</th>
                  <th className="px-4 py-3">Rating</th>
                  <th className="px-4 py-3">Review</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredReviews.map((review) => {
                  const product = productLookup.get(review.productId);
                  return (
                    <tr key={review.id} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3.5 align-top">
                        <p className="font-medium text-slate-900">
                          {review.customerName}
                        </p>
                        <p className="text-xs text-slate-500">{review.customerEmail}</p>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <p className="font-medium text-slate-800">
                          {product?.name ?? 'Removed Item'}
                        </p>
                        <p className="text-xs text-slate-500">
                          {product?.category ?? '—'}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <StarRatingDisplay rating={review.rating} showNumeric />
                      </td>

                      <td className="max-w-xs px-4 py-3.5 align-top">
                        <p className="font-semibold text-slate-900 truncate">
                          {review.title}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">
                          {review.comment}
                        </p>
                        {review.adminResponse && (
                          <p className="mt-1 text-xs font-medium text-blue-700">
                            Admin replied
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-3.5 align-top text-xs text-slate-600 tabular-nums whitespace-nowrap">
                        {formatShortDate(review.createdAt)}
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <StatusBadge status={review.status} />
                      </td>

                      <td className="px-4 py-3.5 align-top">
                        <div className="flex items-center justify-end gap-1.5">
                          {review.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() => moderateReview(review.id, 'approved')}
                              title="Approve review"
                              className="rounded-md border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100"
                            >
                              <CheckCircle2 size={15} />
                            </button>
                          )}
                          {review.status !== 'rejected' && (
                            <button
                              type="button"
                              onClick={() => moderateReview(review.id, 'rejected')}
                              title="Reject review"
                              className="rounded-md border border-amber-200 bg-amber-50 p-1.5 text-amber-700 hover:bg-amber-100"
                            >
                              <XCircle size={15} />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => setDetailReviewId(review.id)}
                            title="View details & respond"
                            className="rounded-md border border-slate-200 bg-white p-1.5 text-slate-700 hover:bg-slate-100"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTargetId(review.id)}
                            title="Delete review"
                            className="rounded-md border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ReviewDetailModal
        review={activeReview}
        productName={
          activeReview ? productLookup.get(activeReview.productId)?.name ?? 'Item' : ''
        }
        productCategory={
          activeReview ? productLookup.get(activeReview.productId)?.category : undefined
        }
        onClose={() => setDetailReviewId(null)}
        onRequestDelete={(id) => setDeleteTargetId(id)}
      />

      <ConfirmDialog
        open={Boolean(deleteTargetId)}
        title="Delete Customer Review"
        description="This permanently removes the review from the database and updates all product rating calculations."
        confirmLabel="Delete Permanently"
        destructive
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteReview(deleteTargetId);
          setDeleteTargetId(null);
        }}
      />
    </div>
  );
}
