import { useState } from 'react';
import { resolveBadge } from '../data/teamBadges';

interface TeamBadgeProps {
  badge?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

const sizeClasses = {
  xs: 'w-5 h-5 text-xs',
  sm: 'w-7 h-7 text-xs',
  md: 'w-10 h-10 text-base',
  lg: 'w-12 h-12 text-lg',
  xl: 'w-16 h-16 text-xl',
  '2xl': 'w-20 h-20 text-2xl',
};

const imgSizeClasses = {
  xs: 'w-4 h-4',
  sm: 'w-6 h-6',
  md: 'w-8 h-8',
  lg: 'w-10 h-10',
  xl: 'w-14 h-14',
  '2xl': 'w-18 h-18',
};

export function TeamBadge({ badge, name = '', size = 'md', className = '' }: TeamBadgeProps) {
  const [hasError, setHasError] = useState(false);
  const resolved = resolveBadge(badge, name);
  const isUrl = Boolean(resolved && (resolved.startsWith('http://') || resolved.startsWith('https://') || resolved.startsWith('data:image/')));

  if (isUrl && !hasError) {
    return (
      <div 
        className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${className}`}
      >
        <img
          src={resolved}
          alt={name || 'Escudo'}
          className={`${imgSizeClasses[size]} object-contain drop-shadow-sm transition-transform duration-200 hover:scale-105`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
        />
      </div>
    );
  }

  // If it's an emoji (e.g. flag or ball or small glyph)
  if (!isUrl && resolved && resolved.length <= 4) {
    return (
      <div 
        className={`inline-flex items-center justify-center select-none shrink-0 ${sizeClasses[size]} ${className}`}
      >
        {resolved}
      </div>
    );
  }

  // Fallback: clean shield/avatar with 2-letter initials
  const initials = name
    ? name
        .split(' ')
        .filter(w => !['fc', 'de', 'del', 'la', 'el', 'los', 'las', 'cf', 'club', 'osc', 'real'].includes(w.toLowerCase()))
        .map(w => w[0])
        .join('')
        .slice(0, 3)
        .toUpperCase() || name.slice(0, 2).toUpperCase()
    : '⚽';

  return (
    <div 
      className={`inline-flex items-center justify-center rounded-xl bg-slate-800 text-white font-black font-mono select-none shrink-0 shadow-inner ${sizeClasses[size]} ${className}`}
      title={name}
    >
      {initials || '⚽'}
    </div>
  );
}
