import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageSquarePlus,
  Package,
  XCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { StatusBadge } from '../../components/common/StatusBadge';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';

export function CustomerDashboardPage() {
  const { currentUser, reviews, products } = usePortal();

  const myReviews = reviews
    .filter((r) => r.customerId === currentUser?.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const totalCount = myReviews.length;
  const approvedCount = myReviews.filter((r) => r.status === 'approved').length;
  const pendingCount = myReviews.filter((r) => r.status === 'pending').length;
  const rejectedCount = myReviews.filter((r) => r.status === 'rejected').length;

  const productLookup = new Map(products.map((p) => [p.id, p]));
  const recentReviews = myReviews.slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {currentUser?.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track your submitted reviews, moderation status, and explore products and services.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/customer/products"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
          >
            <Package size={16} />
            <span>Browse Products</span>
          </Link>
          <Link
            to="/customer/submit-review"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
          >
            <MessageSquarePlus size={16} />
            <span>Submit a Review</span>
          </Link>
        </div>
      </div>

      {/* Summary KPI Grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Total Reviews Submitted</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 tabular-nums">{totalCount}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Approved Reviews</p>
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-emerald-700 tabular-nums">
            {approvedCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Pending Reviews</p>
            <Clock size={16} className="text-amber-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-amber-700 tabular-nums">
            {pendingCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">Rejected Reviews</p>
            <XCircle size={16} className="text-red-600" />
          </div>
          <p className="mt-2 text-3xl font-bold text-red-700 tabular-nums">
            {rejectedCount}
          </p>
        </div>
      </div>

      {/* Recently Submitted Reviews */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Recently Submitted Reviews
            </h2>
            <p className="text-xs text-slate-500">
              New reviews begin in Pending status until verified by an administrator.
            </p>
          </div>
          <Link
            to="/customer/my-reviews"
            className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 hover:underline whitespace-nowrap"
          >
            <span>View All</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {recentReviews.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-slate-800">
              You have not submitted any reviews yet.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Share your experience with one of our products or services to get started.
            </p>
            <Link
              to="/customer/submit-review"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              <MessageSquarePlus size={15} />
              <span>Write Your First Review</span>
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentReviews.map((review) => {
              const product = productLookup.get(review.productId);
              return (
                <div
                  key={review.id}
                  className="flex flex-col justify-between gap-4 px-6 py-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-slate-700">
                        {product?.name ?? 'Catalog Item'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {formatShortDate(review.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900 truncate">
                      {review.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">
                      {review.comment}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <StarRatingDisplay rating={review.rating} showNumeric />
                    <StatusBadge status={review.status} />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
