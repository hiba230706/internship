import { CheckCircle2, Send, ShieldAlert } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { StarRatingInput } from '../../components/common/StarRating';
import { usePortal } from '../../context/PortalContext';

export function SubmitReviewPage() {
  const { products, submitReview } = usePortal();
  const [searchParams] = useSearchParams();
  const preselectedId = searchParams.get('productId') ?? '';

  const [productId, setProductId] = useState<string>(
    products.some((p) => p.id === preselectedId)
      ? preselectedId
      : products[0]?.id ?? ''
  );
  const [rating, setRating] = useState<number>(0);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    if (preselectedId && products.some((p) => p.id === preselectedId)) {
      setProductId(preselectedId);
    }
  }, [preselectedId, products]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!productId) {
      nextErrors.productId = 'Please choose a product or service.';
    }
    if (rating < 1 || rating > 5) {
      nextErrors.rating = 'Please select a star rating from 1 to 5.';
    }
    if (title.trim().length < 4) {
      nextErrors.title = 'Review title must be at least 4 characters.';
    }
    if (comment.trim().length < 15) {
      nextErrors.comment = 'Please provide at least 15 characters of detailed feedback.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmittedSuccess(false);

    if (!validate()) return;

    const res = submitReview({
      productId,
      rating: rating as 1 | 2 | 3 | 4 | 5,
      title,
      comment,
    });

    if (!res.ok) {
      setErrors({ form: res.error ?? 'Could not submit review.' });
      return;
    }

    setSubmittedSuccess(true);
    setRating(0);
    setTitle('');
    setComment('');
    setErrors({});
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Submit a Review
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Share honest, detailed feedback on a product or service. All submissions enter the
          Pending moderation queue before appearing publicly.
        </p>
      </div>

      {submittedSuccess && (
        <div
          role="status"
          className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-emerald-700" />
            <div>
              <p className="text-sm font-semibold text-emerald-900">
                Review submitted successfully
              </p>
              <p className="mt-0.5 text-xs text-emerald-800">
                Your review is saved with status Pending and is now visible in your My
                Reviews list and the administrator moderation queue.
              </p>
            </div>
          </div>
          <Link
            to="/customer/my-reviews"
            className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
          >
            View My Reviews
          </Link>
        </div>
      )}

      {errors.form && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <ShieldAlert size={17} className="mt-0.5 shrink-0 text-red-600" />
          <span>{errors.form}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
        noValidate
      >
        <div>
          <label
            htmlFor="review-product"
            className="block text-sm font-medium text-slate-800"
          >
            Product or Service
          </label>
          <select
            id="review-product"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          >
            <option value="">Select a product or service...</option>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} ({product.category})
              </option>
            ))}
          </select>
          {errors.productId && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.productId}</p>
          )}
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-800">
            Overall Star Rating
          </span>
          <div className="mt-1.5">
            <StarRatingInput
              value={rating}
              onChange={(val) => setRating(val)}
              error={errors.rating}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="review-title"
            className="block text-sm font-medium text-slate-800"
          >
            Review Title
          </label>
          <input
            id="review-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Summarize your experience in one sentence"
            maxLength={120}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          />
          {errors.title && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.title}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="review-comment"
            className="block text-sm font-medium text-slate-800"
          >
            Detailed Feedback
          </label>
          <textarea
            id="review-comment"
            rows={5}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="What worked well? What could be improved? Specific details help other customers and our team."
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          />
          <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
            <span>{errors.comment ? <span className="font-medium text-red-600">{errors.comment}</span> : 'Minimum 15 characters'}</span>
            <span className="tabular-nums">{comment.length} chars</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5">
          <Link
            to="/customer/products"
            className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
          >
            <Send size={15} />
            <span>Submit Review</span>
          </button>
        </div>
      </form>
    </div>
  );
}
