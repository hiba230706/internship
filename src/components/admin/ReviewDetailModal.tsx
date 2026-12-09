import { CheckCircle2, MessageSquareReply, Trash2, X, XCircle } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { StarRatingDisplay } from '../common/StarRating';
import { StatusBadge } from '../common/StatusBadge';
import { usePortal } from '../../context/PortalContext';
import { formatShortDate } from '../../services/analyticsService';
import { Review } from '../../types/portal';

interface ReviewDetailModalProps {
  review: Review | null;
  productName: string;
  productCategory?: string;
  onClose: () => void;
  onRequestDelete?: (reviewId: string) => void;
}

export function ReviewDetailModal({
  review,
  productName,
  productCategory,
  onClose,
  onRequestDelete,
}: ReviewDetailModalProps) {
  const { moderateReview, respondToReview } = usePortal();
  const [responseText, setResponseText] = useState('');

  useEffect(() => {
    setResponseText(review?.adminResponse?.message ?? '');
  }, [review]);

  if (!review) return null;

  const handleSaveResponse = (e: FormEvent) => {
    e.preventDefault();
    respondToReview(review.id, responseText);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-detail-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-blue-700">{productName}</span>
              {productCategory && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{productCategory}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{formatShortDate(review.createdAt)}</span>
            </div>
            <h2
              id="review-detail-title"
              className="mt-1.5 text-lg font-bold text-slate-900"
            >
              {review.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close review details"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm">
            <span className="font-semibold text-slate-900">{review.customerName}</span>
            <span className="ml-2 text-xs text-slate-500">{review.customerEmail}</span>
          </div>

          <div className="flex items-center gap-3">
            <StarRatingDisplay rating={review.rating} size="md" showNumeric />
            <StatusBadge status={review.status} />
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <p className="text-sm leading-relaxed text-slate-800">{review.comment}</p>
        </div>

        {/* Moderation Controls */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs font-medium text-slate-500">Moderation Decision</span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => moderateReview(review.id, 'approved')}
              disabled={review.status === 'approved'}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <CheckCircle2 size={14} />
              <span>Approve</span>
            </button>
            <button
              type="button"
              onClick={() => moderateReview(review.id, 'rejected')}
              disabled={review.status === 'rejected'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition-colors hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <XCircle size={14} />
              <span>Reject</span>
            </button>
            {onRequestDelete && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestDelete(review.id);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            )}
          </div>
        </div>

        {/* Official Admin Response Form */}
        <form
          onSubmit={handleSaveResponse}
          className="mt-5 border-t border-slate-200 pt-5"
        >
          <label
            htmlFor="admin-response-input"
            className="flex items-center gap-2 text-sm font-semibold text-slate-900"
          >
            <MessageSquareReply size={16} className="text-blue-700" />
            <span>Official Administrator Response</span>
          </label>
          <p className="mt-0.5 text-xs text-slate-500">
            Published responses appear directly beneath approved reviews in the Customer
            Portal.
          </p>
          <textarea
            id="admin-response-input"
            rows={3}
            value={responseText}
            onChange={(e) => setResponseText(e.target.value)}
            placeholder="Write an official response to this customer's feedback..."
            className="mt-2.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
          />
          <div className="mt-3 flex items-center justify-end gap-2">
            {review.adminResponse && (
              <button
                type="button"
                onClick={() => {
                  setResponseText('');
                  respondToReview(review.id, '');
                }}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Clear Response
              </button>
            )}
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {review.adminResponse ? 'Update Response' : 'Publish Response'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
