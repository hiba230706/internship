import { Star } from 'lucide-react';
import { useMemo } from 'react';
import {
  CategoryRatingsChart,
  MonthlyVolumeChart,
  RatingDistributionChart,
} from '../../components/charts/AnalyticsCharts';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { usePortal } from '../../context/PortalContext';
import {
  calculateCategoryMetrics,
  calculateMonthlyTrend,
} from '../../services/analyticsService';

export function AdminAnalyticsPage() {
  const { products, reviews, globalAnalytics, getProductSummary } = usePortal();

  const categoryMetrics = useMemo(
    () => calculateCategoryMetrics(products, reviews),
    [products, reviews]
  );

  const monthlyTrend = useMemo(() => calculateMonthlyTrend(reviews), [reviews]);

  const productRows = useMemo(() => {
    return products
      .map((product) => ({
        product,
        summary: getProductSummary(product.id),
      }))
      .sort((a, b) => b.summary.averageRating - a.summary.averageRating);
  }, [products, getProductSummary]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Analytics & Rating Summary
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          All ratings and distributions are calculated dynamically from approved reviews only.
        </p>
      </div>

      {/* Top Formula / Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Overall Average Rating</p>
          <p className="mt-2 flex items-center gap-2 text-3xl font-bold text-slate-900 tabular-nums">
            <span>{globalAnalytics.overallAverageRating.toFixed(2)}</span>
            <Star size={20} className="fill-amber-400 text-amber-500" />
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Sum of approved ratings / {globalAnalytics.approvedReviews} approved
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">5-Star Approved Reviews</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 tabular-nums">
            {globalAnalytics.distribution[5]}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {globalAnalytics.approvedReviews > 0
              ? Math.round(
                  (globalAnalytics.distribution[5] / globalAnalytics.approvedReviews) * 100
                )
              : 0}
            % of approved reviews
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Positive Share (4★–5★)</p>
          <p className="mt-2 text-3xl font-bold text-emerald-700 tabular-nums">
            {globalAnalytics.positiveShare}%
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {globalAnalytics.distribution[5] + globalAnalytics.distribution[4]} positive
            reviews
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Excluded from Public Avg</p>
          <p className="mt-2 text-3xl font-bold text-slate-900 tabular-nums">
            {globalAnalytics.pendingReviews + globalAnalytics.rejectedReviews}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {globalAnalytics.pendingReviews} pending · {globalAnalytics.rejectedReviews}{' '}
            rejected
          </p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-semibold text-slate-900">
            1–5 Star Distribution
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">Approved reviews breakdown</p>
          <div className="mt-5">
            <RatingDistributionChart
              distribution={globalAnalytics.distribution}
              totalApproved={globalAnalytics.approvedReviews}
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Average Rating by Category
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">Catalog performance comparison</p>
          <div className="mt-5">
            <CategoryRatingsChart categories={categoryMetrics} />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Monthly Submission Volume
          </h2>
          <p className="mt-0.5 text-xs text-slate-500">Last 6 active months by status</p>
          <div className="mt-4">
            <MonthlyVolumeChart points={monthlyTrend} />
          </div>
        </div>
      </div>

      {/* Per-Product Rating Breakdown Table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-4">
          <h2 className="text-base font-semibold text-slate-900">
            Product & Service Rating Breakdown
          </h2>
          <p className="text-xs text-slate-500">
            Detailed star counts per offering (approved reviews only).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-5 py-3">Product / Service</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Avg. Rating</th>
                <th className="px-4 py-3 text-right">Approved</th>
                <th className="px-3 py-3 text-right">5★</th>
                <th className="px-3 py-3 text-right">4★</th>
                <th className="px-3 py-3 text-right">3★</th>
                <th className="px-3 py-3 text-right">2★</th>
                <th className="px-3 py-3 text-right">1★</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {productRows.map(({ product, summary }) => (
                <tr key={product.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5 font-medium text-slate-900">
                    {product.name}
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-600">
                    {product.category}
                  </td>
                  <td className="px-4 py-3.5">
                    <StarRatingDisplay rating={summary.averageRating} showNumeric />
                  </td>
                  <td className="px-4 py-3.5 text-right font-semibold text-slate-900 tabular-nums">
                    {summary.approvedCount}
                  </td>
                  <td className="px-3 py-3.5 text-right text-slate-700 tabular-nums">
                    {summary.distribution[5]}
                  </td>
                  <td className="px-3 py-3.5 text-right text-slate-700 tabular-nums">
                    {summary.distribution[4]}
                  </td>
                  <td className="px-3 py-3.5 text-right text-slate-700 tabular-nums">
                    {summary.distribution[3]}
                  </td>
                  <td className="px-3 py-3.5 text-right text-slate-700 tabular-nums">
                    {summary.distribution[2]}
                  </td>
                  <td className="px-3 py-3.5 text-right text-slate-700 tabular-nums">
                    {summary.distribution[1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
