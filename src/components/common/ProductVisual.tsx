import { useState } from 'react';
import { Product } from '../../types/portal';

interface ProductVisualProps {
  product: Pick<Product, 'name' | 'category' | 'visualType' | 'imageUrl'>;
  className?: string;
}

function SvgArtwork({ type }: { type: Product['visualType'] }) {
  switch (type) {
    case 'svg-vault':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F1F5F9" />
          <g stroke="#CBD5E1" strokeWidth="1">
            <line x1="0" y1="60" x2="400" y2="60" />
            <line x1="0" y1="150" x2="400" y2="150" />
            <line x1="0" y1="240" x2="400" y2="240" />
            <line x1="100" y1="0" x2="100" y2="300" />
            <line x1="200" y1="0" x2="200" y2="300" />
            <line x1="300" y1="0" x2="300" y2="300" />
          </g>
          <rect x="115" y="65" width="170" height="170" rx="16" fill="#0F172A" />
          <rect x="130" y="80" width="140" height="140" rx="10" fill="#1E293B" stroke="#334155" strokeWidth="2" />
          <circle cx="200" cy="150" r="38" fill="#0F172A" stroke="#3B82F6" strokeWidth="3" />
          <circle cx="200" cy="150" r="14" fill="#1D4ED8" />
          <line x1="200" y1="112" x2="200" y2="128" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
          <line x1="200" y1="172" x2="200" y2="188" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
          <line x1="162" y1="150" x2="178" y2="150" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
          <line x1="222" y1="150" x2="238" y2="150" stroke="#93C5FD" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'svg-workflow':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F8FAFC" />
          <rect x="55" y="115" width="76" height="70" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="162" y="65" width="76" height="70" rx="10" fill="#1E293B" />
          <rect x="162" y="165" width="76" height="70" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="269" y="115" width="76" height="70" rx="10" fill="#1D4ED8" />
          <path d="M131 150 H148 V100 H162" fill="none" stroke="#64748B" strokeWidth="2.5" />
          <path d="M131 150 H148 V200 H162" fill="none" stroke="#64748B" strokeWidth="2.5" />
          <path d="M238 100 H254 V150 H269" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M238 200 H254 V150 H269" fill="none" stroke="#64748B" strokeWidth="2.5" />
          <rect x="73" y="143" width="40" height="14" rx="4" fill="#E2E8F0" />
          <rect x="180" y="93" width="40" height="14" rx="4" fill="#60A5FA" />
          <rect x="180" y="193" width="40" height="14" rx="4" fill="#E2E8F0" />
          <rect x="287" y="143" width="40" height="14" rx="4" fill="#DBEAFE" />
        </svg>
      );
    case 'svg-shield':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F1F5F9" />
          <circle cx="200" cy="150" r="105" fill="#E2E8F0" opacity="0.6" />
          <path
            d="M200 62 L276 92 V152 C276 198 243 232 200 248 C157 232 124 198 124 152 V92 L200 62 Z"
            fill="#0F172A"
          />
          <path
            d="M200 82 L258 105 V150 C258 186 232 213 200 227 C168 213 142 186 142 150 V105 L200 82 Z"
            fill="#1E293B"
            stroke="#3B82F6"
            strokeWidth="2"
          />
          <path
            d="M178 152 L194 168 L226 132"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'svg-gateway':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F8FAFC" />
          <rect x="70" y="75" width="260" height="150" rx="12" fill="#0F172A" />
          <rect x="86" y="95" width="228" height="28" rx="6" fill="#1E293B" />
          <rect x="86" y="136" width="228" height="28" rx="6" fill="#1E293B" />
          <rect x="86" y="177" width="228" height="28" rx="6" fill="#1E293B" />
          <rect x="98" y="104" width="60" height="10" rx="3" fill="#3B82F6" />
          <rect x="98" y="145" width="96" height="10" rx="3" fill="#10B981" />
          <rect x="98" y="186" width="132" height="10" rx="3" fill="#60A5FA" />
          <rect x="278" y="104" width="22" height="10" rx="3" fill="#475569" />
          <rect x="278" y="145" width="22" height="10" rx="3" fill="#475569" />
          <rect x="278" y="186" width="22" height="10" rx="3" fill="#475569" />
        </svg>
      );
    case 'svg-concierge':
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F1F5F9" />
          <rect x="75" y="65" width="250" height="170" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="98" y="90" width="90" height="12" rx="4" fill="#0F172A" />
          <rect x="98" y="114" width="204" height="8" rx="3" fill="#E2E8F0" />
          <rect x="98" y="140" width="60" height="72" rx="8" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
          <rect x="170" y="140" width="60" height="72" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="242" y="140" width="60" height="72" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="112" y="156" width="32" height="8" rx="3" fill="#1D4ED8" />
          <rect x="184" y="156" width="32" height="8" rx="3" fill="#64748B" />
          <rect x="256" y="156" width="32" height="8" rx="3" fill="#64748B" />
        </svg>
      );
    case 'svg-audit':
    default:
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <rect width="400" height="300" fill="#F8FAFC" />
          <rect x="95" y="55" width="210" height="190" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="120" y="82" width="100" height="12" rx="4" fill="#0F172A" />
          <rect x="120" y="116" width="16" height="16" rx="4" fill="#16A34A" />
          <rect x="148" y="120" width="132" height="8" rx="3" fill="#CBD5E1" />
          <rect x="120" y="150" width="16" height="16" rx="4" fill="#16A34A" />
          <rect x="148" y="154" width="112" height="8" rx="3" fill="#CBD5E1" />
          <rect x="120" y="184" width="16" height="16" rx="4" fill="#1D4ED8" />
          <rect x="148" y="188" width="122" height="8" rx="3" fill="#CBD5E1" />
        </svg>
      );
  }
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.visualType === 'image' && product.imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
        <img
          src={product.imageUrl}
          alt={product.name}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      <SvgArtwork type={product.visualType === 'image' ? 'svg-gateway' : product.visualType} />
    </div>
  );
}
