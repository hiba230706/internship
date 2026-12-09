import { CheckCircle2, Eye, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ReviewDetailModal } from '../../components/admin/ReviewDetailModal';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { StatusBadge } from '../../components/common/StatusBadge';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';

export function AdminModerationPage() {
  const { reviews, products, moderateReview } = usePortal();
  const [selectedReviewId, setSelectedReviewId] = useState<string | null>(null);

  const productLookup = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products]
  );

  const pendingReviews = useMemo(
    () =>
      reviews
        .filter((r) => r.status === 'pending')
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [reviews]
  );

  const recentlyModerated = useMemo(
    () =>
      reviews
        .filter((r) => r.status !== 'pending')
        .sort(
          (a, b) =>
            new Date(b.updatedAt ?? b.createdAt).getTime() -
            new Date(a.updatedAt ?? a.createdAt).getTime()
        )
        .slice(0, 6),
    [reviews]
  );

  const activeReview = selectedReviewId
    ? reviews.find((r) => r.id === selectedReviewId) ?? null
    : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Feedback Moderation
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Review pending submissions before they become visible to customers and count toward
          product averages.
        </p>
      </div>

      {/* Pending Queue */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Pending Reviews ({pendingReviews.length})
          </h2>
        </div>

        {pendingReviews.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
            <CheckCircle2 size={28} className="mx-auto text-emerald-600" />
            <p className="mt-3 text-sm font-semibold text-slate-900">
              All pending reviews have been moderated
            </p>
            <p className="mt-1 text-xs text-slate-500">
              New customer submissions will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {pendingReviews.map((review) => {
              const product = productLookup.get(review.productId);
              return (
                <article
                  key={review.id}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-blue-700">
                          {product?.name ?? 'Catalog Item'}
                        </span>
                        {product && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{product.category}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {formatShortDate(review.createdAt)}
                        </span>
                      </div>
                      <h3 className="mt-1.5 text-base font-semibold text-slate-900">
                        {review.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Submitted by{' '}
                        <span className="font-medium text-slate-700">
                          {review.customerName}
                        </span>{' '}
                        ({review.customerEmail})
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <StarRatingDisplay rating={review.rating} showNumeric />
                      <StatusBadge status={review.status} />
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    {review.comment}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedReviewId(review.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Eye size={14} />
                      <span>View Details</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => moderateReview(review.id, 'rejected')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                    >
                      <XCircle size={14} />
                      <span>Reject</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => moderateReview(review.id, 'approved')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                    >
                      <CheckCircle2 size={14} />
                      <span>Approve</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Recently Moderated Reference */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            Recently Moderated Decisions
          </h2>
        </div>
        <div className="divide-y divide-slate-100">
          {recentlyModerated.map((review) => {
            const product = productLookup.get(review.productId);
            return (
              <div
                key={review.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-3.5"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {review.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {review.customerName} · {product?.name ?? 'Item'} ·{' '}
                    {formatShortDate(review.createdAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <StarRatingDisplay rating={review.rating} />
                  <StatusBadge status={review.status} />
                  <button
                    type="button"
                    onClick={() => setSelectedReviewId(review.id)}
                    className="text-xs font-medium text-blue-700 hover:underline"
                  >
                    Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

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
