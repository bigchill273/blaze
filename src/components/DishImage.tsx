import { useState } from 'react';
import { Utensils } from 'lucide-react';
import { BLAZE_IMAGES, type BlazeImageKey } from '../data/blazeImages';

interface DishImageProps {
  imageKey: BlazeImageKey;
  alt: string;
  className?: string;
  variant?: 'thumb' | 'card' | 'feature';
  priority?: boolean;
}

export function DishImage({
  imageKey,
  alt,
  className = '',
  variant = 'card',
  priority = false,
}: DishImageProps) {
  const [failed, setFailed] = useState(false);
  const asset = BLAZE_IMAGES[imageKey];

  if (failed || !asset) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#232629] to-[#181A1D] text-[#B8BEB9] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="h-7 w-7 mb-1.5 opacity-60" />
        <span className="text-xs font-medium px-3 text-center line-clamp-1">{alt}</span>
      </div>
    );
  }

  const isThumb = variant === 'thumb';
  const src = variant === 'feature' ? asset.lg : asset.sm;
  const srcSet = isThumb
    ? undefined
    : `${asset.sm} ${asset.smWidth}w, ${asset.lg} ${asset.lgWidth}w`;
  const sizes =
    variant === 'feature'
      ? '(max-width: 1024px) 95vw, 760px'
      : variant === 'card'
        ? '(max-width: 640px) 92vw, 380px'
        : undefined;

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={asset.width}
      height={asset.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'low'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
