import { ArrowRight, CheckCircle2, ShieldCheck, Star, UserPlus, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductVisual } from '../../components/common/ProductVisual';
import { StarRatingDisplay } from '../../components/common/StarRating';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';

export function LandingPage() {
  const { products, reviews, globalAnalytics, getProductSummary, currentUser } = usePortal();

  const approvedReviews = reviews
    .filter((r) => r.status === 'approved')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const featuredProducts = products.slice(0, 3);
  const productLookup = new Map(products.map((p) => [p.id, p]));

  return (
    <div>
      {/* Hero & Dual Portal Entry */}
      <section id="overview" className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-blue-700">
                Unified Customer Feedback & Review Platform
              </p>
              <h1 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl text-balance">
                Transparent product reviews paired with structured moderation
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Customer Feedback Portal brings customers and operations teams together in one
                shared workspace. Customers browse products, share verified ratings, and track
                feedback status while administrators moderate submissions, publish official
                responses, and monitor real-time satisfaction analytics.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to={
                    currentUser?.role === 'customer' ? '/customer/dashboard' : '/login'
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                >
                  <Users size={16} />
                  <span>Customer Login</span>
                  <ArrowRight size={15} />
                </Link>

                <Link
                  to={
                    currentUser?.role === 'admin' ? '/admin/dashboard' : '/admin/login'
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 whitespace-nowrap"
                >
                  <ShieldCheck size={16} />
                  <span>Administrator Login</span>
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <span>New Customer?</span>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800 hover:underline"
                >
                  <UserPlus size={15} />
                  <span>Create an Account</span>
                </Link>
              </div>
            </div>

            {/* Dual Access Card */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    Choose Your Portal Experience
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">
                    Both portals share one live dataset persisted in your browser.
                  </p>

                  <div className="mt-6 space-y-4">
                    <div className="rounded-lg border border-slate-200 bg-white p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            Customer Portal
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            Explore {globalAnalytics.totalProducts} products & services, submit
                            1–5 star reviews, and track moderation status.
                          </p>
                          <p className="mt-2 font-mono text-xs text-slate-500">
                            Demo: customer@example.com / customer123
                          </p>
                        </div>
                        <Link
                          to="/login"
                          className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100 whitespace-nowrap shrink-0"
                        >
                          Sign In
                        </Link>
                      </div>
                    </div>

                    <div className="rounded-lg border border-slate-200 bg-white p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900">
                            Administrator Portal
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            Approve or reject pending reviews, respond to customers, manage
                            catalog items, and inspect analytics.
                          </p>
                          <p className="mt-2 font-mono text-xs text-slate-500">
                            Demo: admin@example.com / admin123
                          </p>
                        </div>
                        <Link
                          to="/admin/login"
                          className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
                        >
                          Admin Sign In
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-6 border-t border-slate-200 pt-4 text-xs text-slate-500">
                  Demonstration-only authentication powered by localStorage. No external
                  server or database setup required.
                </p>
              </div>
            </div>
          </div>

          {/* 4-column Live Metrics Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-4">
            <div>
              <p className="text-xs font-medium text-slate-500">Products & Services</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {globalAnalytics.totalProducts}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Approved Reviews</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {globalAnalytics.approvedReviews}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Overall Average Rating</p>
              <p className="mt-1 flex items-center gap-1.5 text-2xl font-bold text-slate-900 tabular-nums">
                <span>{globalAnalytics.overallAverageRating.toFixed(2)}</span>
                <Star size={18} className="fill-amber-400 text-amber-500" />
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Registered Customers</p>
              <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums">
                {globalAnalytics.totalCustomers}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Featured Catalog Highlights
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Live ratings calculated strictly from approved customer reviews.
            </p>
          </div>
          <Link
            to="/login"
            className="text-sm font-semibold text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap"
          >
            Sign in to browse all {globalAnalytics.totalProducts} items
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => {
            const summary = getProductSummary(product.id);
            return (
              <div
                key={product.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <ProductVisual product={product} className="aspect-4/3 w-full" />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{product.type}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                    <StarRatingDisplay rating={summary.averageRating} showNumeric />
                    <span className="text-xs text-slate-500 tabular-nums">
                      {summary.approvedCount} approved reviews
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Verified Approved Reviews Showcase */}
      <section id="recent-reviews" className="border-t border-slate-200 bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                Recent Verified Customer Reviews
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Only administrator-approved reviews appear in public summaries.
              </p>
            </div>
            <Link
              to="/register"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 whitespace-nowrap"
            >
              <span>Join & Write a Review</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {approvedReviews.map((review) => {
              const product = productLookup.get(review.productId);
              return (
                <article
                  key={review.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-blue-700">
                        {product?.name ?? 'Catalog Item'}
                      </p>
                      <h3 className="mt-1 text-base font-semibold text-slate-900">
                        {review.title}
                      </h3>
                    </div>
                    <StarRatingDisplay rating={review.rating} showNumeric />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    {review.comment}
                  </p>

                  {review.adminResponse && (
                    <div className="mt-4 rounded-lg border border-slate-200 bg-white p-3.5">
                      <p className="text-xs font-semibold text-slate-900">
                        Response from {review.adminResponse.authorName}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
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
                    <span className="tabular-nums">
                      {formatShortDate(review.createdAt)}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
