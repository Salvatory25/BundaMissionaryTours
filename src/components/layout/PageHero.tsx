import { motion } from 'framer-motion';
import { Breadcrumbs, type BreadcrumbItem } from '@/components/layout/Breadcrumbs';
import { BrushEdgeDivider } from '@/components/marketing/BrushEdgeDivider';
import type { SupportedLanguage } from '@/lib/i18n';

interface PageHeroProps {
  lang: SupportedLanguage;
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageHero({
  lang,
  eyebrow,
  title,
  subtitle,
  image,
  breadcrumbs,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[46vh] sm:min-h-[52vh] items-end bg-forest-950 text-ivory overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-60"
        style={{ backgroundImage: `url("${image}")` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/45 to-forest-950/50" />

      <div className="container relative z-10 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl space-y-4"
        >
          <Breadcrumbs lang={lang} items={breadcrumbs} light className="mb-4" />
          <p className="eyebrow text-gold-300">{eyebrow}</p>
          <h1 className="editorial-heading-xl text-ivory">{title}</h1>
          {subtitle && (
            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-ivory-200/90 pt-1">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>

      <BrushEdgeDivider fill="#F7F3EB" />
    </section>
  );
}
