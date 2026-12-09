import { Edit3, MessageSquarePlus, Trash2, X } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { StarRatingDisplay, StarRatingInput } from '../../components/common/StarRating';
import { StatusBadge } from '../../components/common/StatusBadge';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';
import { ModerationStatus, Review } from '../../types/portal';

export function MyReviewsPage() {
  const { currentUser, reviews, products, updateCustomerReview, deleteReview } = usePortal();
  const [statusFilter, setStatusFilter] = useState<'all' | ModerationStatus>('all');
  const [editingReview, setEditingReview] = useState<Review | null>(null);
  const [editRating, setEditRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [editTitle, setEditTitle] = useState('');
  const [editComment, setEditComment] = useState('');
  const [editError, setEditError] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const productLookup = useMemo(
    () => new Map(products.map((p) => [p.id, p])),
    [products]
  );

  const myReviews = useMemo(() => {
    return reviews
      .filter((r) => r.customerId === currentUser?.id)
      .filter((r) => statusFilter === 'all' || r.status === statusFilter)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [reviews, currentUser, statusFilter]);

  const startEditing = (review: Review) => {
    setEditingReview(review);
    setEditRating(review.rating);
    setEditTitle(review.title);
    setEditComment(review.comment);
    setEditError('');
  };

  const handleSaveEdit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingReview) return;
    if (editTitle.trim().length < 4) {
      setEditError('Review title must be at least 4 characters.');
      return;
    }
    if (editComment.trim().length < 15) {
      setEditError('Detailed feedback must be at least 15 characters.');
      return;
    }
    const res = updateCustomerReview(editingReview.id, {
      rating: editRating,
      title: editTitle,
      comment: editComment,
    });
    if (!res.ok) {
      setEditError(res.error ?? 'Failed to save changes.');
      return;
    }
    setEditingReview(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">My Reviews</h1>
          <p className="mt-1 text-sm text-slate-600">
            Manage your submitted reviews. Editing any review resets its status to Pending for
            re-moderation.
          </p>
        </div>

        <Link
          to="/customer/submit-review"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
        >
          <MessageSquarePlus size={16} />
          <span>New Review</span>
        </Link>
      </div>

      {/* Status Filter Bar */}
      <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1">
        {(['all', 'approved', 'pending', 'rejected'] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium capitalize transition-colors ${
              statusFilter === status
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {myReviews.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-semibold text-slate-900">
            No reviews found in this view
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {statusFilter === 'all'
              ? 'Submit your first product or service review to track it here.'
              : `You currently have no ${statusFilter} reviews.`}
          </p>
          <Link
            to="/customer/submit-review"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800"
          >
            Submit a Review
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {myReviews.map((review) => {
            const product = productLookup.get(review.productId);
            return (
              <article
                key={review.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <Link
                        to={`/customer/products/${review.productId}`}
                        className="font-semibold text-blue-700 hover:underline"
                      >
                        {product?.name ?? 'Catalog Item'}
                      </Link>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        Submitted {formatShortDate(review.createdAt)}
                      </span>
                      {review.updatedAt && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            Updated {formatShortDate(review.updatedAt)}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="mt-1.5 text-base font-semibold text-slate-900">
                      {review.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <StarRatingDisplay rating={review.rating} showNumeric />
                    <StatusBadge status={review.status} />
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {review.comment}
                </p>

                {review.adminResponse && (
                  <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs font-semibold text-slate-900">
                      Administrator Response · {review.adminResponse.authorName}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {review.adminResponse.message}
                    </p>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">
                    {review.status === 'pending' &&
                      'Awaiting administrator review before public listing.'}
                    {review.status === 'approved' &&
                      'Published publicly and counted in product ratings.'}
                    {review.status === 'rejected' &&
                      'Not published publicly. You may edit and resubmit for review.'}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEditing(review)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      <Edit3 size={13} />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTargetId(review.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Review Modal */}
      {editingReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Edit Your Review</h2>
              <button
                type="button"
                onClick={() => setEditingReview(null)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Saving changes will set this review&apos;s status back to Pending until an
              administrator approves the update.
            </p>

            {editError && (
              <p className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
                {editError}
              </p>
            )}

            <form onSubmit={handleSaveEdit} className="mt-4 space-y-4">
              <div>
                <span className="block text-sm font-medium text-slate-800">Rating</span>
                <div className="mt-1.5">
                  <StarRatingInput value={editRating} onChange={setEditRating} />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-review-title"
                  className="block text-sm font-medium text-slate-800"
                >
                  Title
                </label>
                <input
                  id="edit-review-title"
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="edit-review-comment"
                  className="block text-sm font-medium text-slate-800"
                >
                  Feedback
                </label>
                <textarea
                  id="edit-review-comment"
                  rows={4}
                  value={editComment}
                  onChange={(e) => setEditComment(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingReview(null)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Save & Resubmit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTargetId)}
        title="Delete Review"
        description="Are you sure you want to permanently delete this review? This action cannot be undone."
        confirmLabel="Delete Review"
        destructive
        onCancel={() => setDeleteTargetId(null)}
        onConfirm={() => {
          if (deleteTargetId) deleteReview(deleteTargetId);
          setDeleteTargetId(null);
        }}
      />
    </div>
  );
}
