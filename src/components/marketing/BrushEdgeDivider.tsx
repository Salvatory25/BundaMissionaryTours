import { useId } from 'react';
import { cn } from '@/lib/utils';

interface BrushEdgeDividerProps {
  /** Fill color matching the section directly beneath the hero. */
  fill?: string;
  className?: string;
}

/**
 * Painterly dry-brush / feathered horizontal paint-stroke edge divider
 * positioned along the bottom edge of full-bleed hero imagery.
 */
export function BrushEdgeDivider({
  fill = '#3E532E',
  className,
}: BrushEdgeDividerProps) {
  const filterId = `dry-brush-${useId().replace(/:/g, '')}`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-0 -bottom-px z-20 w-full overflow-hidden leading-none',
        className
      )}
    >
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block w-full h-8 sm:h-10 md:h-12"
      >
        <defs>
          <filter id={filterId} x="-5%" y="-30%" width="110%" height="160%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.025 0.28"
              numOctaves="3"
              seed="14"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="9"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>

        {/* Soft feathered dry-bristle wash above the main edge */}
        <path
          d="M-20 22 C 180 28, 360 19, 560 24 C 760 28, 940 18, 1140 23 C 1280 27, 1380 21, 1460 24 L 1460 48 L -20 48 Z"
          fill={fill}
          fillOpacity="0.45"
          filter={`url(#${filterId})`}
        />

        {/* Secondary fine bristle streak */}
        <path
          d="M-20 27 C 200 32, 420 23, 660 28 C 880 33, 1080 22, 1280 28 C 1360 30, 1420 26, 1460 28 L 1460 48 L -20 48 Z"
          fill={fill}
          fillOpacity="0.72"
          filter={`url(#${filterId})`}
        />

        {/* Solid base paint edge */}
        <path
          d="M-20 33 C 220 36, 460 29, 720 33 C 960 37, 1180 29, 1460 33 L 1460 52 L -20 52 Z"
          fill={fill}
          filter={`url(#${filterId})`}
        />

        {/* Clean solid bottom strip ensuring zero gap into the next section */}
        <rect x="0" y="42" width="1440" height="8" fill={fill} />
      </svg>
    </div>
  );
}
