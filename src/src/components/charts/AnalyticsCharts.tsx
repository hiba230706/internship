import { Star } from 'lucide-react';
import {
  CategoryMetric,
  MonthlyTrendPoint,
  RatingDistribution,
} from '../../types/portal';

interface RatingDistributionChartProps {
  distribution: RatingDistribution;
  totalApproved: number;
}

export function RatingDistributionChart({
  distribution,
  totalApproved,
}: RatingDistributionChartProps) {
  const levels = [5, 4, 3, 2, 1] as const;

  return (
    <div className="space-y-3">
      {levels.map((stars) => {
        const count = distribution[stars];
        const percentage =
          totalApproved > 0 ? Math.round((count / totalApproved) * 100) : 0;

        return (
          <div key={stars} className="flex items-center gap-3 text-sm">
            <div className="flex w-14 shrink-0 items-center gap-1 font-medium text-slate-700 tabular-nums">
              <span>{stars}</span>
              <Star size={13} className="fill-amber-400 text-amber-500" />
            </div>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  stars >= 4
                    ? 'bg-blue-700'
                    : stars === 3
                    ? 'bg-amber-500'
                    : 'bg-red-500'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
            <div className="w-20 shrink-0 text-right text-xs font-medium text-slate-600 tabular-nums">
              {count} ({percentage}%)
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface CategoryRatingsChartProps {
  categories: CategoryMetric[];
}

export function CategoryRatingsChart({ categories }: CategoryRatingsChartProps) {
  if (categories.length === 0) {
    return <p className="text-sm text-slate-500">No category data available.</p>;
  }

  return (
    <div className="space-y-3.5">
      {categories.map((cat) => {
        const widthPct = Math.round((cat.averageRating / 5) * 100);
        return (
          <div key={cat.category} className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="font-medium text-slate-800 truncate">{cat.category}</span>
              <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                {cat.averageRating > 0 ? cat.averageRating.toFixed(2) : '0.00'} / 5 ·{' '}
                {cat.approvedReviewCount} approved
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-slate-900 transition-all duration-300"
                style={{ width: `${widthPct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface MonthlyVolumeChartProps {
  points: MonthlyTrendPoint[];
}

export function MonthlyVolumeChart({ points }: MonthlyVolumeChartProps) {
  if (points.length === 0) {
    return <p className="text-sm text-slate-500">No timeline data available.</p>;
  }

  const maxTotal = Math.max(...points.map((p) => p.total), 1);

  return (
    <div>
      <div className="flex h-48 items-end justify-between gap-3 border-b border-slate-200 pt-4 pb-2">
        {points.map((point) => {
          const approvedHeight = Math.round((point.approved / maxTotal) * 140);
          const pendingHeight = Math.round((point.pending / maxTotal) * 140);
          const rejectedHeight = Math.round((point.rejected / maxTotal) * 140);

          return (
            <div
              key={point.monthKey}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <span className="text-xs font-medium text-slate-700 tabular-nums">
                {point.total}
              </span>
              <div className="flex w-full max-w-[40px] flex-col-reverse overflow-hidden rounded-t-md bg-slate-50">
                {approvedHeight > 0 && (
                  <div
                    title={`Approved: ${point.approved}`}
                    className="w-full bg-blue-700"
                    style={{ height: `${approvedHeight}px` }}
                  />
                )}
                {pendingHeight > 0 && (
                  <div
                    title={`Pending: ${point.pending}`}
                    className="w-full bg-amber-400"
                    style={{ height: `${pendingHeight}px` }}
                  />
                )}
                {rejectedHeight > 0 && (
                  <div
                    title={`Rejected: ${point.rejected}`}
                    className="w-full bg-red-400"
                    style={{ height: `${rejectedHeight}px` }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex items-center justify-between gap-3">
        {points.map((point) => (
          <span
            key={point.monthKey}
            className="flex-1 text-center text-xs text-slate-500 tabular-nums"
          >
            {point.label}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-blue-700" /> Approved
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-amber-400" /> Pending
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-xs bg-red-400" /> Rejected
        </span>
      </div>
    </div>
  );
}
