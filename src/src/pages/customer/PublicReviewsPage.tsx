import { CheckCircle2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';

type SortOption = 'newest' | 'oldest' | 'highest' | 'lowest';
type DateWindow = 'all' | '7d' | '30d' | '90d' | '180d';

export function PublicReviewsPage() {
  const { reviews, products } = usePortal();

  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');
  const [dateWindow, setDateWindow] = useState<DateWindow>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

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
    const now = Date.now();
    const windowDaysMap: Record<Exclude<DateWindow, 'all'>, number> = {
      '7d': 7,
      '30d': 30,
      '90d': 90,
      '180d': 180,
    };

    return reviews
      .filter((r) => r.status === 'approved')
      .filter((r) => {
        const product = productLookup.get(r.productId);
        if (selectedProduct !== 'all' && r.productId !== selectedProduct) return false;
        if (selectedCategory !== 'all' && product?.category !== selectedCategory) return false;
        if (selectedRating !== 'all' && r.rating !== Number(selectedRating)) return false;

        if (dateWindow !== 'all') {
          const days = windowDaysMap[dateWindow];
          const cutoff = now - days * 24 * 60 * 60 * 1000;
          if (new Date(r.createdAt).getTime() < cutoff) return false;
        }

        if (query) {
          const text = `${r.title} ${r.comment} ${r.customerName} ${product?.name ?? ''}`.toLowerCase();
          if (!text.includes(query)) return false;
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
    selectedProduct,
    selectedCategory,
    selectedRating,
    dateWindow,
    sortBy,
    search,
  ]);

  const resetFilters = () => {
    setSearch('');
    setSelectedProduct('all');
    setSelectedCategory('all');
    setSelectedRating('all');
    setDateWindow('all');
    setSortBy('newest');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Browse Customer Reviews
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Explore verified, administrator-approved reviews across all products and services.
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
              placeholder="Search reviews or keywords..."
              aria-label="Search reviews"
              className="w-full rounded-lg border border-slate-300 py-2 pr-3 pl-9 text-sm focus:border-blue-600 focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by product or service"
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">All Products & Services</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by star rating"
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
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
            aria-label="Filter by submission date"
            value={dateWindow}
            onChange={(e) => setDateWindow(e.target.value as DateWindow)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-blue-600 focus:outline-none"
          >
            <option value="all">Any Date</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="180d">Last 6 Months</option>
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            Showing {filteredReviews.length} approved{' '}
            {filteredReviews.length === 1 ? 'review' : 'reviews'}
          </span>

          <div className="flex items-center gap-3">
            <label htmlFor="sort-reviews" className="text-xs text-slate-500">
              Sort by
            </label>
            <select
              id="sort-reviews"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
            </select>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-blue-700 hover:underline"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {filteredReviews.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-slate-900">
            No approved reviews match your current filters
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Adjust your filter selections to view more verified customer reviews.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReviews.map((review) => {
            const product = productLookup.get(review.productId);
            return (
              <article
                key={review.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <Link
                        to={`/customer/products/${review.productId}`}
                        className="font-semibold text-blue-700 hover:underline"
                      >
                        {product?.name ?? 'Catalog Item'}
                      </Link>
                      {product && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{product.category}</span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1 text-base font-semibold text-slate-900">
                      {review.title}
                    </h2>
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
                        Official Response · {review.adminResponse.authorName}
                      </span>
                      <span className="text-slate-500 tabular-nums">
                        {formatShortDate(review.adminResponse.respondedAt)}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-700">
                      {review.adminResponse.message}
                    </p>
                  </div>
                )}

                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                  <CheckCircle2 size={13} className="text-emerald-600" />
                  <span className="font-medium text-slate-700">
                    {review.customerName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatShortDate(review.createdAt)}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
