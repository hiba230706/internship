import { Star } from 'lucide-react';
import { useState } from 'react';

interface StarRatingDisplayProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
  showNumeric?: boolean;
}

export function StarRatingDisplay({
  rating,
  size = 'sm',
  showNumeric = false,
}: StarRatingDisplayProps) {
  const iconSize = size === 'lg' ? 20 : size === 'md' ? 16 : 14;

  return (
    <div className="inline-flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5 stars`}>
      <div className="inline-flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = rating >= star - 0.25;
          const partial = !filled && rating >= star - 0.75;
          return (
            <span key={star} className="relative inline-flex">
              <Star
                size={iconSize}
                className={
                  filled
                    ? 'fill-amber-400 text-amber-500'
                    : partial
                    ? 'fill-amber-200 text-amber-400'
                    : 'fill-slate-100 text-slate-300'
                }
              />
            </span>
          );
        })}
      </div>
      {showNumeric && (
        <span className="text-sm font-semibold text-slate-900 tabular-nums">
          {rating > 0 ? rating.toFixed(1) : '0.0'}
        </span>
      )}
    </div>
  );
}

interface StarRatingInputProps {
  value: number;
  onChange: (rating: 1 | 2 | 3 | 4 | 5) => void;
  error?: string;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Poor — Needs major improvement',
  2: 'Fair — Below expectations',
  3: 'Good — Meets expectations',
  4: 'Very Good — Reliable experience',
  5: 'Excellent — Exceeds expectations',
};

export function StarRatingInput({ value, onChange, error }: StarRatingInputProps) {
  const [hovered, setHovered] = useState<number>(0);
  const activeValue = hovered || value;

  return (
    <div>
      <div
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2"
        onMouseLeave={() => setHovered(0)}
        role="radiogroup"
        aria-label="Select star rating"
      >
        {([1, 2, 3, 4, 5] as const).map((star) => {
          const isFilled = activeValue >= star;
          return (
            <button
              key={star}
              type="button"
              role="radio"
              aria-checked={value === star}
              aria-label={`${star} star${star > 1 ? 's' : ''}`}
              onMouseEnter={() => setHovered(star)}
              onClick={() => onChange(star)}
              className="rounded p-1 transition-transform duration-150 hover:scale-110 focus-visible:outline-2 focus-visible:outline-blue-600"
            >
              <Star
                size={24}
                className={
                  isFilled
                    ? 'fill-amber-400 text-amber-500 transition-colors'
                    : 'fill-slate-100 text-slate-300 transition-colors'
                }
              />
            </button>
          );
        })}
        <span className="ml-2 text-sm font-medium text-slate-700 tabular-nums">
          {activeValue > 0 ? `${activeValue}/5` : 'Select rating'}
        </span>
      </div>
      {activeValue > 0 && (
        <p className="mt-1.5 text-xs text-slate-600">{RATING_LABELS[activeValue]}</p>
      )}
      {error && <p className="mt-1 text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
