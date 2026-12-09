import {
  CategoryMetric,
  GlobalAnalytics,
  MonthlyTrendPoint,
  Product,
  ProductRatingSummary,
  RatingDistribution,
  Review,
  User,
} from '../types/portal';

function createEmptyDistribution(): RatingDistribution {
  return { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
}

export function calculateProductRatingSummary(
  productId: string,
  reviews: Review[]
): ProductRatingSummary {
  const productReviews = reviews.filter((r) => r.productId === productId);
  const approvedReviews = productReviews.filter((r) => r.status === 'approved');
  const distribution = createEmptyDistribution();

  let sum = 0;
  for (const rev of approvedReviews) {
    sum += rev.rating;
    distribution[rev.rating] += 1;
  }

  const approvedCount = approvedReviews.length;
  const averageRating = approvedCount > 0 ? Number((sum / approvedCount).toFixed(2)) : 0;

  return {
    productId,
    averageRating,
    approvedCount,
    totalCount: productReviews.length,
    distribution,
  };
}

export function calculateGlobalAnalytics(
  users: User[],
  products: Product[],
  reviews: Review[]
): GlobalAnalytics {
  const totalCustomers = users.filter((u) => u.role === 'customer').length;
  const totalProducts = products.length;
  const totalReviews = reviews.length;

  const approvedList = reviews.filter((r) => r.status === 'approved');
  const pendingReviews = reviews.filter((r) => r.status === 'pending').length;
  const rejectedReviews = reviews.filter((r) => r.status === 'rejected').length;
  const approvedReviews = approvedList.length;

  const distribution = createEmptyDistribution();
  let sum = 0;
  let positiveCount = 0;
  let respondedCount = 0;

  for (const rev of approvedList) {
    sum += rev.rating;
    distribution[rev.rating] += 1;
    if (rev.rating >= 4) positiveCount += 1;
    if (rev.adminResponse) respondedCount += 1;
  }

  const overallAverageRating =
    approvedReviews > 0 ? Number((sum / approvedReviews).toFixed(2)) : 0;
  const moderatedCount = approvedReviews + rejectedReviews;
  const approvalRate =
    moderatedCount > 0 ? Math.round((approvedReviews / moderatedCount) * 100) : 0;
  const positiveShare =
    approvedReviews > 0 ? Math.round((positiveCount / approvedReviews) * 100) : 0;
  const responseRate =
    approvedReviews > 0 ? Math.round((respondedCount / approvedReviews) * 100) : 0;

  return {
    totalCustomers,
    totalProducts,
    totalReviews,
    approvedReviews,
    pendingReviews,
    rejectedReviews,
    overallAverageRating,
    approvalRate,
    positiveShare,
    responseRate,
    distribution,
  };
}

export function calculateCategoryMetrics(
  products: Product[],
  reviews: Review[]
): CategoryMetric[] {
  const categoryMap = new Map<
    string,
    { productIds: Set<string>; sum: number; approvedCount: number }
  >();

  for (const product of products) {
    if (!categoryMap.has(product.category)) {
      categoryMap.set(product.category, {
        productIds: new Set(),
        sum: 0,
        approvedCount: 0,
      });
    }
    categoryMap.get(product.category)!.productIds.add(product.id);
  }

  const productCategoryLookup = new Map(products.map((p) => [p.id, p.category]));

  for (const review of reviews) {
    if (review.status !== 'approved') continue;
    const category = productCategoryLookup.get(review.productId);
    if (!category) continue;
    const entry = categoryMap.get(category);
    if (entry) {
      entry.sum += review.rating;
      entry.approvedCount += 1;
    }
  }

  return Array.from(categoryMap.entries())
    .map(([category, data]) => ({
      category,
      productCount: data.productIds.size,
      approvedReviewCount: data.approvedCount,
      averageRating:
        data.approvedCount > 0
          ? Number((data.sum / data.approvedCount).toFixed(2))
          : 0,
    }))
    .sort((a, b) => b.averageRating - a.averageRating);
}

export function calculateMonthlyTrend(reviews: Review[]): MonthlyTrendPoint[] {
  const monthNames = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];

  const buckets = new Map<
    string,
    {
      label: string;
      total: number;
      approved: number;
      pending: number;
      rejected: number;
      approvedSum: number;
    }
  >();

  for (const rev of reviews) {
    const date = new Date(rev.createdAt);
    if (Number.isNaN(date.getTime())) continue;
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth();
    const key = `${year}-${String(month + 1).padStart(2, '0')}`;
    const label = `${monthNames[month]} ${String(year).slice(-2)}`;

    if (!buckets.has(key)) {
      buckets.set(key, {
        label,
        total: 0,
        approved: 0,
        pending: 0,
        rejected: 0,
        approvedSum: 0,
      });
    }

    const bucket = buckets.get(key)!;
    bucket.total += 1;
    if (rev.status === 'approved') {
      bucket.approved += 1;
      bucket.approvedSum += rev.rating;
    } else if (rev.status === 'pending') {
      bucket.pending += 1;
    } else {
      bucket.rejected += 1;
    }
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([monthKey, b]) => ({
      monthKey,
      label: b.label,
      total: b.total,
      approved: b.approved,
      pending: b.pending,
      rejected: b.rejected,
      averageRating:
        b.approved > 0 ? Number((b.approvedSum / b.approved).toFixed(2)) : 0,
    }));
}

export function formatShortDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
