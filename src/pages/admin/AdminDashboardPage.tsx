import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  Star,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ReviewDetailModal } from '../../components/admin/ReviewDetailModal';
import { RatingDistributionChart } from '../../components/charts/AnalyticsCharts';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { StatusBadge } from '../../components/common/StatusBadge';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';

export function AdminDashboardPage() {
  const { reviews, products, globalAnalytics, moderateReview } = usePortal();
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);

  const productLookup = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products]
  );

  const pendingQueue = useMemo(
    () =>
      reviews
        .filter((r) => r.status === 'pending')
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [reviews]
  );

  const recentReviews = useMemo(
    () =>
      [...reviews]
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5),
    [reviews]
  );

  const activeReview = selectedReviewId
    ? reviews.find((r) => r.id === selectedReviewId) ?? null
    : null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Administrator Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Real-time overview of customer accounts, catalog ratings, and moderation workload.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/analytics"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
          >
            Full Analytics
          </Link>
          <Link
            to="/admin/moderation"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
          >
            <span>Open Moderation Queue</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>

      {/* Core Dynamic Metrics */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Total Customers</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {globalAnalytics.totalCustomers}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Products & Services</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {globalAnalytics.totalProducts}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Total Reviews</p>
          <p className="mt-2 text-2xl font-bold text-slate-900 tabular-nums">
            {globalAnalytics.totalReviews}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Approved</p>
          <p className="mt-2 text-2xl font-bold text-emerald-700 tabular-nums">
            {globalAnalytics.approvedReviews}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Pending</p>
          <p className="mt-2 text-2xl font-bold text-amber-700 tabular-nums">
            {globalAnalytics.pendingReviews}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-medium text-slate-500">Rejected</p>
          <p className="mt-2 text-2xl font-bold text-red-700 tabular-nums">
            {globalAnalytics.rejectedReviews}
          </p>
        </div>
        <div className="col-span-2 rounded-xl border border-slate-200 bg-white p-4 sm:col-span-1">
          <p className="text-xs font-medium text-slate-500">Avg. Rating</p>
          <p className="mt-2 flex items-center gap-1.5 text-2xl font-bold text-slate-900 tabular-nums">
            <span>{globalAnalytics.overallAverageRating.toFixed(2)}</span>
            <Star size={17} className="fill-amber-400 text-amber-500" />
          </p>
        </div>
      </div>

      {/* Distribution Chart & Customer Satisfaction Overview */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Rating Distribution (Approved Reviews)
              </h2>
              <p className="text-xs text-slate-500">
                Calculated from {globalAnalytics.approvedReviews} approved customer reviews
              </p>
            </div>
            <span className="text-lg font-bold text-slate-900 tabular-nums">
              {globalAnalytics.overallAverageRating.toFixed(2)} / 5.00
            </span>
          </div>
          <div className="mt-6">
            <RatingDistributionChart
              distribution={globalAnalytics.distribution}
              totalApproved={globalAnalytics.approvedReviews}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="text-base font-semibold text-slate-900">
            Customer Satisfaction Overview
          </h2>
          <p className="text-xs text-slate-500">
            Key sentiment and moderation health indicators
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Positive Sentiment (4★ & 5★)
                </p>
                <p className="text-xs text-slate-500">
                  Share of approved reviews rated 4 stars or higher
                </p>
              </div>
              <span className="text-xl font-bold text-emerald-700 tabular-nums">
                {globalAnalytics.positiveShare}%
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-sm font-medium text-slate-800">Moderation Approval Rate</p>
                <p className="text-xs text-slate-500">
                  Approved vs. rejected across moderated reviews
                </p>
              </div>
              <span className="text-xl font-bold text-slate-900 tabular-nums">
                {globalAnalytics.approvalRate}%
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Admin Response Coverage
                </p>
                <p className="text-xs text-slate-500">
                  Approved reviews with an official administrator reply
                </p>
              </div>
              <span className="text-xl font-bold text-blue-700 tabular-nums">
                {globalAnalytics.responseRate}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pending Moderation Queue & Recent Reviews */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-slate-200 bg-white lg:col-span-6">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-amber-600" />
              <h2 className="text-base font-semibold text-slate-900">
                Pending Moderation Queue ({pendingQueue.length})
              </h2>
            </div>
            <Link
              to="/admin/moderation"
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              Manage Queue
            </Link>
          </div>

          {pendingQueue.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm font-medium text-slate-800">Moderation queue clear</p>
              <p className="mt-1 text-xs text-slate-500">
                All customer reviews have been moderated.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {pendingQueue.slice(0, 5).map((review) => {
                const product = productLookup.get(review.productId);
                return (
                  <div key={review.id} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-blue-700 truncate">
                          {product?.name ?? 'Catalog Item'}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-slate-900 truncate">
                          {review.title}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {review.customerName} · {formatShortDate(review.createdAt)}
                        </p>
                      </div>
                      <StarRatingDisplay rating={review.rating} showNumeric />
                    </div>

                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {review.comment}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => moderateReview(review.id, 'approved')}
                        className="inline-flex items-center gap-1 rounded-md bg-emerald-700 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-800"
                      >
                        <CheckCircle2 size={13} />
                        <span>Approve</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => moderateReview(review.id, 'rejected')}
                        className="inline-flex items-center gap-1 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-100"
                      >
                        <XCircle size={13} />
                        <span>Reject</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedReviewId(review.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                      >
                        <Eye size={13} />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white lg:col-span-6">
          <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Recent Customer Reviews
            </h2>
            <Link
              to="/admin/reviews"
              className="text-xs font-semibold text-blue-700 hover:underline"
            >
              All Reviews
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {recentReviews.map((review) => {
              const product = productLookup.get(review.productId);
              return (
                <div
                  key={review.id}
                  className="flex items-start justify-between gap-4 p-5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-medium text-slate-800">
                        {review.customerName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{product?.name ?? 'Catalog Item'}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-slate-900 truncate">
                      {review.title}
                    </p>
                    <p className="mt-0.5 line-clamp-1 text-xs text-slate-600">
                      {review.comment}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <StatusBadge status={review.status} />
                    <button
                      type="button"
                      onClick={() => setSelectedReviewId(review.id)}
                      className="text-xs font-medium text-blue-700 hover:underline"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <ReviewDetailModal
        review={activeReview}
        productName={
          activeReview ? productLookup.get(activeReview.productId)?.name ?? 'Item' : ''
        }
        productCategory={
          activeReview ? productLookup.get(activeReview.productId)?.category : undefined
        }
        onClose={() => setSelectedReviewId(null)}
      />
    </div>
  );
}
