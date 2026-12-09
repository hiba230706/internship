import { ArrowLeft, CheckCircle2, MessageSquarePlus } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { RatingDistributionChart } from '../../components/charts/AnalyticsCharts';
import { ProductVisual } from '../../components/common/ProductVisual';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';

export function ProductDetailsPage() {
  const { productId } = useParams<{ productId: string }>();
  const { products, reviews, getProductSummary } = usePortal();

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
        <h1 className="text-lg font-semibold text-slate-900">
          Product or Service Not Found
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          This catalog item may have been removed by an administrator.
        </p>
        <Link
          to="/customer/products"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <ArrowLeft size={15} />
          <span>Back to Catalog</span>
        </Link>
      </div>
    );
  }

  const summary = getProductSummary(product.id);
  const approvedReviews = reviews
    .filter((r) => r.productId === product.id && r.status === 'approved')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="space-y-8">
      <div>
        <Link
          to="/customer/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft size={15} />
          <span>Back to Products & Services</span>
        </Link>
      </div>

      {/* Product Overview Split */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid items-stretch lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ProductVisual product={product} className="h-full min-h-[260px] w-full" />
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-blue-700">{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.type}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-700">{product.priceLabel}</span>
              </div>

              <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                {product.name}
              </h1>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {product.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <div className="flex items-center gap-3">
                <StarRatingDisplay rating={summary.averageRating} size="lg" showNumeric />
                <span className="text-sm text-slate-600 tabular-nums">
                  Based on {summary.approvedCount} approved{' '}
                  {summary.approvedCount === 1 ? 'review' : 'reviews'}
                </span>
              </div>

              <Link
                to={`/customer/submit-review?productId=${product.id}`}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
              >
                <MessageSquarePlus size={16} />
                <span>Write a Review</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Rating Breakdown & Approved Reviews */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-semibold text-slate-900">Rating Summary</h2>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-4xl font-bold text-slate-900 tabular-nums">
                {summary.averageRating.toFixed(2)}
              </span>
              <span className="text-sm text-slate-500">out of 5.00</span>
            </div>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              {summary.approvedCount} verified approved reviews
            </p>
            <div className="mt-6">
              <RatingDistributionChart
                distribution={summary.distribution}
                totalApproved={summary.approvedCount}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-6 py-4">
              <h2 className="text-base font-semibold text-slate-900">
                Approved Customer Reviews ({approvedReviews.length})
              </h2>
            </div>

            {approvedReviews.length === 0 ? (
              <div className="p-10 text-center">
                <p className="text-sm font-medium text-slate-800">
                  No approved reviews for this item yet.
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Be the first customer to share verified feedback.
                </p>
                <Link
                  to={`/customer/submit-review?productId=${product.id}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  Write a Review
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {approvedReviews.map((review) => (
                  <article key={review.id} className="p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold text-slate-900">
                          {review.title}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                          <CheckCircle2 size={13} className="text-emerald-600" />
                          <span className="font-medium text-slate-700">
                            {review.customerName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            {formatShortDate(review.createdAt)}
                          </span>
                        </div>
                      </div>
                      <StarRatingDisplay rating={review.rating} showNumeric />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {review.comment}
                    </p>

                    {review.adminResponse && (
                      <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-slate-900">
                            Administrator Response · {review.adminResponse.authorName}
                          </span>
                          <span className="text-slate-500 tabular-nums">
                            {formatShortDate(review.adminResponse.respondedAt)}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                          {review.adminResponse.message}
                        </p>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
