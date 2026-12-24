import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface EditorialSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  tone?: 'ivory' | 'cream' | 'forest';
  className?: string;
  children: ReactNode;
}

export function EditorialSection({
  id,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'ivory',
  className,
  children,
}: EditorialSectionProps) {
  const toneClasses = {
    ivory: 'bg-ivory text-charcoal',
    cream: 'bg-ivory-200/70 text-charcoal',
    forest: 'bg-forest-900 text-ivory',
  }[tone];

  return (
    <section id={id} className={cn('py-20 lg:py-28', toneClasses, className)}>
      <div className="container">
        {(eyebrow || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={cn(
              'mb-12 lg:mb-16 max-w-3xl space-y-4',
              align === 'center' && 'mx-auto text-center'
            )}
          >
            {eyebrow && (
              <p className={cn('eyebrow', tone === 'forest' && 'text-gold-300')}>
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                className={cn(
                  'editorial-heading-lg',
                  tone === 'forest' ? 'text-ivory' : 'text-forest-950'
                )}
              >
                {title}
              </h2>
            )}
            {subtitle && (
              <p
                className={cn(
                  'text-base leading-relaxed',
                  tone === 'forest' ? 'text-ivory-300/85' : 'text-charcoal-500'
                )}
              >
                {subtitle}
              </p>
            )}
            <div
              className={cn(
                'editorial-divider pt-1',
                align === 'center' && 'mx-auto'
              )}
            />
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
