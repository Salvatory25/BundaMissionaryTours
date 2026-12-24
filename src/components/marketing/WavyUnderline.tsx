import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface WavyUnderlineProps {
  color?: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
}

/**
 * Signature Bunda Missionary Tours golden wavy brush underline.
 * Animates smoothly from left to right on mount or scroll-into-view.
 */
export function WavyUnderline({
  color = '#F5B942',
  className,
  immediate = false,
  delay = 0.25,
}: WavyUnderlineProps) {
  const animProps = immediate
    ? {
        initial: { opacity: 0, scaleX: 0 },
        animate: { opacity: 1, scaleX: 1 },
      }
    : {
        initial: { opacity: 0, scaleX: 0 },
        whileInView: { opacity: 1, scaleX: 1 },
        viewport: { once: true, amount: 0.4 },
      };

  return (
    <motion.svg
      {...animProps}
      transition={{ duration: 1.45, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: '0% 50%' }}
      viewBox="0 0 280 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      preserveAspectRatio="none"
      className={cn('w-full h-3 sm:h-3.5 mt-0.5', className)}
    >
      <path
        d="M4 14 C 24 2, 42 20, 62 11 C 82 2, 100 20, 120 11 C 140 2, 158 20, 178 11 C 198 2, 216 20, 236 11 C 254 3, 266 15, 276 10"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}
