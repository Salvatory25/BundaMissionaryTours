import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SeoHead } from '@/lib/seo';
import type { SupportedLanguage } from '@/lib/i18n';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { usePageContent } from '@/hooks/usePublicContent';
import { cn } from '@/lib/utils';

const inquirySchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(6, 'Please enter a phone or WhatsApp number'),
  country: z.string().min(2, 'Please enter your country of residence'),
  arrivalDate: z.string().min(1, 'Please select an approximate arrival date'),
  departureDate: z.string().min(1, 'Please select an approximate departure date'),
  adults: z.coerce.number().int().min(1, 'At least 1 adult is required').max(30),
  children: z.coerce.number().int().min(0).max(20),
  experiences: z.array(z.string()).min(1, 'Select at least one desired experience'),
  budgetRange: z.string().min(1, 'Select a budget range'),
  accommodationStyle: z.string().min(1, 'Select an accommodation preference'),
  specialRequests: z.string().max(2000).optional(),
  websiteHoneypot: z.string().max(0).optional(),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

const EXPERIENCE_OPTIONS = [
  'Wildlife Safari (Mainland Tanzania)',
  'Zanzibar Beach & Island Escape',
  'Safari & Zanzibar Combination',
  'Mount Kilimanjaro Trekking',
  'Honeymoon / Romantic Trip',
  'Family Holiday',
  'Cultural & Spice Experiences',
];

const BUDGET_OPTIONS = [
  'Flexible / Request Guidance',
  'Mid-Range Comfort',
  'Upper Mid-Range / Boutique',
  'Luxury / Private Camps',
];

const ACCOMMODATION_OPTIONS = [
  'Comfortable Lodges & Boutique Hotels',
  'Tented Safari Camps & Beach Resorts',
  'Luxury Lodges & Private Villas',
  'Mix of Comfort & Value',
];

export function TailorMadePage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const { data: page } = usePageContent('tailor-made');
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      country: '',
      arrivalDate: '',
      departureDate: '',
      adults: 2,
      children: 0,
      experiences: ['Safari & Zanzibar Combination'],
      budgetRange: 'Mid-Range Comfort',
      accommodationStyle: 'Tented Safari Camps & Beach Resorts',
      specialRequests: '',
      websiteHoneypot: '',
    },
  });

  const selectedExperiences = form.watch('experiences');

  const toggleExperience = (exp: string) => {
    const current = form.getValues('experiences');
    const next = current.includes(exp)
      ? current.filter((item) => item !== exp)
      : [...current, exp];
    form.setValue('experiences', next, { shouldValidate: true });
  };

  const handleNext = async () => {
    if (step === 1) {
      const ok = await form.trigger(['experiences', 'arrivalDate', 'departureDate', 'adults', 'children']);
      if (ok) setStep(2);
    } else if (step === 2) {
      const ok = await form.trigger(['budgetRange', 'accommodationStyle']);
      if (ok) setStep(3);
    }
  };

  const onSubmit = async (values: InquiryFormValues) => {
    setSubmitError(null);
    if (values.websiteHoneypot) return;

    const generatedRef = `BMT-INQ-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.functions.invoke('submit-inquiry', {
          body: { ...values, language: lang },
        });
        if (error) throw error;
        setSubmittedRef(data?.reference_code || generatedRef);
        return;
      } catch (err) {
        setSubmitError(
          err instanceof Error
            ? err.message
            : 'Unable to submit inquiry right now. Please try again.'
        );
        return;
      }
    }

    // Preview mode fallback when Supabase env is not yet configured
    setSubmittedRef(`${generatedRef} (Preview Mode)`);
  };

  return (
    <>
      <SeoHead
        title="Tailor-Made Tours"
        description="Design your custom Tanzania safari, Zanzibar beach holiday, or Kilimanjaro trek with Bunda Missionary Tours."
        lang={lang}
        canonicalPath="/tailor-made"
      />

      <PageHero
        lang={lang}
        eyebrow="Bespoke Trip Planning"
        title={page?.hero_title || 'Plan Your Journey'}
        subtitle={
          page?.hero_subtitle ||
          'Share your travel dates, desired experiences, and preferences. Our Zanzibar team will prepare a personalized itinerary and itemized quotation.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Tailor-Made Tours' }]}
      />

      <EditorialSection tone="ivory">
        <div className="mx-auto max-w-3xl">
          {submittedRef ? (
            <div className="border border-forest-800/30 bg-ivory-50 p-10 text-center space-y-5">
              <CheckCircle2 className="h-12 w-12 text-forest-800 mx-auto" />
              <p className="eyebrow">Inquiry Received</p>
              <h2 className="editorial-heading-md text-forest-950">
                Thank You for Planning With Bunda Missionary Tours
              </h2>
              <p className="text-sm text-charcoal-600">
                Your inquiry reference is{' '}
                <span className="font-mono font-semibold text-forest-900">{submittedRef}</span>.
              </p>
              <p className="text-sm text-charcoal-500 max-w-lg mx-auto">
                Our travel planners will review your dates and preferences and respond with a
                tailored itinerary and itemized quotation. No booking is confirmed until you
                approve the proposal.
              </p>
              {!isSupabaseConfigured && (
                <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 p-3">
                  Preview Mode: Connect your Supabase development project in <code>.env.local</code>{' '}
                  to persist inquiries to PostgreSQL and trigger email notifications.
                </p>
              )}
            </div>
          ) : (
            <div className="border border-ivory-300 bg-ivory-50 p-6 sm:p-10 space-y-8">
              {/* Step Indicator */}
              <div className="grid grid-cols-3 gap-3 border-b border-ivory-300 pb-6">
                {[
                  { n: 1, label: '1. Experiences & Dates' },
                  { n: 2, label: '2. Style & Comfort' },
                  { n: 3, label: '3. Your Details' },
                ].map((item) => (
                  <div
                    key={item.n}
                    className={cn(
                      'text-xs font-medium uppercase tracking-widecaps pb-2 border-b-2 transition-colors',
                      step >= item.n
                        ? 'border-forest-800 text-forest-950'
                        : 'border-transparent text-charcoal-400'
                    )}
                  >
                    {item.label}
                  </div>
                ))}
              </div>

              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" noValidate>
                {/* Honeypot anti-spam field */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  {...form.register('websiteHoneypot')}
                />

                {step === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label>Desired Experiences</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {EXPERIENCE_OPTIONS.map((exp) => {
                          const active = selectedExperiences.includes(exp);
                          return (
                            <button
                              key={exp}
                              type="button"
                              onClick={() => toggleExperience(exp)}
                              className={cn(
                                'text-left px-4 py-3 text-sm border transition-colors',
                                active
                                  ? 'border-forest-800 bg-forest-800 text-ivory'
                                  : 'border-ivory-300 bg-ivory text-charcoal-700 hover:border-forest-700'
                              )}
                            >
                              {exp}
                            </button>
                          );
                        })}
                      </div>
                      {form.formState.errors.experiences && (
                        <p className="text-xs text-destructive">
                          {form.formState.errors.experiences.message}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="arrivalDate">Arrival Date</Label>
                        <Input id="arrivalDate" type="date" {...form.register('arrivalDate')} />
                        {form.formState.errors.arrivalDate && (
                          <p className="text-xs text-destructive">
                            {form.formState.errors.arrivalDate.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="departureDate">Departure Date</Label>
                        <Input id="departureDate" type="date" {...form.register('departureDate')} />
                        {form.formState.errors.departureDate && (
                          <p className="text-xs text-destructive">
                            {form.formState.errors.departureDate.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="adults">Adults</Label>
                        <Input id="adults" type="number" min={1} max={30} {...form.register('adults')} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="children">Children</Label>
                        <Input id="children" type="number" min={0} max={20} {...form.register('children')} />
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label>Travel Budget Preference</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {BUDGET_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => form.setValue('budgetRange', opt, { shouldValidate: true })}
                            className={cn(
                              'text-left px-4 py-3 text-sm border transition-colors',
                              form.watch('budgetRange') === opt
                                ? 'border-forest-800 bg-forest-800 text-ivory'
                                : 'border-ivory-300 bg-ivory text-charcoal-700 hover:border-forest-700'
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label>Accommodation Style</Label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {ACCOMMODATION_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              form.setValue('accommodationStyle', opt, { shouldValidate: true })
                            }
                            className={cn(
                              'text-left px-4 py-3 text-sm border transition-colors',
                              form.watch('accommodationStyle') === opt
                                ? 'border-forest-800 bg-forest-800 text-ivory'
                                : 'border-ivory-300 bg-ivory text-charcoal-700 hover:border-forest-700'
                            )}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="specialRequests">Special Requests or Notes</Label>
                      <Textarea
                        id="specialRequests"
                        placeholder="Celebrations, dietary requirements, mobility considerations, preferred parks or pace..."
                        {...form.register('specialRequests')}
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input id="fullName" placeholder="Your full name" {...form.register('fullName')} />
                        {form.formState.errors.fullName && (
                          <p className="text-xs text-destructive">
                            {form.formState.errors.fullName.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="you@example.com" {...form.register('email')} />
                        {form.formState.errors.email && (
                          <p className="text-xs text-destructive">
                            {form.formState.errors.email.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone / WhatsApp</Label>
                        <Input id="phone" placeholder="+1 / +44 / +49 ..." {...form.register('phone')} />
                        {form.formState.errors.phone && (
                          <p className="text-xs text-destructive">
                            {form.formState.errors.phone.message}
                          </p>
                        )}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country of Residence</Label>
                        <Input id="country" placeholder="e.g. Germany, USA, France" {...form.register('country')} />
                        {form.formState.errors.country && (
                          <p className="text-xs text-destructive">
                            {form.formState.errors.country.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {submitError && (
                      <p className="text-sm text-destructive bg-red-50 border border-red-200 p-3">
                        {submitError}
                      </p>
                    )}
                  </div>
                )}

                <div className="flex items-center justify-between pt-6 border-t border-ivory-300">
                  {step > 1 ? (
                    <Button type="button" variant="outline" onClick={() => setStep((s) => (s - 1) as 1 | 2)}>
                      <ArrowLeft className="h-4 w-4" />
                      Previous
                    </Button>
                  ) : (
                    <span />
                  )}

                  {step < 3 ? (
                    <Button type="button" variant="primary" onClick={handleNext}>
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  ) : (
                    <Button type="submit" variant="primary" size="lg" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting ? 'Submitting...' : 'Submit Custom Inquiry'}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </EditorialSection>
    </>
  );
}
