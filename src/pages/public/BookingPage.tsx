import { useMemo, useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { SeoHead } from '@/lib/seo';
import { formatMoney } from '@/lib/currency';
import type { SupportedLanguage } from '@/lib/i18n';
import { usePageContent, usePublicTours } from '@/hooks/usePublicContent';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const bookingSchema = z.object({
  tourSlug: z.string().min(1, 'Please select a tour experience'),
  travelStartDate: z.string().min(1, 'Please choose a preferred start date'),
  adults: z.coerce.number().int().min(1, 'At least 1 adult required').max(20),
  children: z.coerce.number().int().min(0).max(15),
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(6, 'Phone or WhatsApp number is required'),
  country: z.string().min(2, 'Country is required'),
  nationality: z.string().min(2, 'Nationality is required for park permits'),
  specialRequests: z.string().max(2000).optional(),
  honeypot: z.string().max(0).optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const [searchParams] = useSearchParams();
  const { data: toursData } = usePublicTours(lang);
  const { data: page } = usePageContent('booking');
  const tours = toursData?.tours ?? [];
  const initialTour = searchParams.get('tour') || tours[0]?.slug || '';
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const paymentMode = (import.meta.env.VITE_PAYMENT_MODE as string | undefined) || 'unconfigured';

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      tourSlug: initialTour,
      travelStartDate: '',
      adults: 2,
      children: 0,
      fullName: '',
      email: '',
      phone: '',
      country: '',
      nationality: '',
      specialRequests: '',
      honeypot: '',
    },
  });

  const watchedSlug = form.watch('tourSlug');
  const watchedAdults = form.watch('adults');
  const watchedChildren = form.watch('children');
  const selectedTour = useMemo(
    () => tours.find((t) => t.slug === watchedSlug),
    [watchedSlug, tours]
  );

  const onSubmit = async (values: BookingFormValues) => {
    setErrorMsg(null);
    if (values.honeypot) return;

    const generatedRef = `BMT-BK-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.functions.invoke('submit-booking', {
          body: { ...values, language: lang },
        });
        if (error) throw error;
        setBookingRef(data?.reference_code || generatedRef);
        return;
      } catch (err) {
        setErrorMsg(
          err instanceof Error ? err.message : 'Could not submit booking request.'
        );
        return;
      }
    }

    setBookingRef(`${generatedRef} (Preview Mode)`);
  };

  return (
    <>
      <SeoHead
        title="Book a Tour"
        description="Submit a tour booking request with Bunda Missionary Tours in Zanzibar, Tanzania."
        lang={lang}
        canonicalPath="/booking"
      />

      <PageHero
        lang={lang}
        eyebrow="Direct Tour Booking"
        title={page?.hero_title || 'Request Your Booking'}
        subtitle={
          page?.hero_subtitle ||
          'Select your preferred experience and travel dates. Our team verifies availability and sends your official confirmation and payment instructions.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Booking' }]}
      />

      <EditorialSection tone="ivory">
        {bookingRef ? (
          <div className="mx-auto max-w-2xl border border-forest-800/30 bg-ivory-50 p-10 text-center space-y-5">
            <CheckCircle2 className="h-12 w-12 text-forest-800 mx-auto" />
            <Badge variant="gold">Status: Pending Availability Review</Badge>
            <h2 className="editorial-heading-md text-forest-950">
              Booking Request Submitted
            </h2>
            <p className="text-sm text-charcoal-600">
              Booking Reference:{' '}
              <span className="font-mono font-semibold text-forest-900">{bookingRef}</span>
            </p>
            <p className="text-sm text-charcoal-500">
              Important: A booking request does not automatically confirm a trip. Our Zanzibar
              booking officer will verify lodge and park availability, finalize your itemized
              pricing, and send confirmation details.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="lg:col-span-8 border border-ivory-300 bg-ivory-50 p-6 sm:p-9 space-y-6"
              noValidate
            >
              <input type="text" className="hidden" tabIndex={-1} {...form.register('honeypot')} />

              <div className="space-y-2">
                <Label htmlFor="tourSlug">Select Experience</Label>
                <select
                  id="tourSlug"
                  {...form.register('tourSlug')}
                  className="flex h-11 w-full border border-ivory-300 bg-ivory-50 px-3.5 text-sm text-charcoal focus-visible:outline-none focus-visible:border-forest-700"
                >
                  {tours.map((t) => (
                    <option key={t.slug} value={t.slug}>
                      {t.title} ({t.days} Days / {t.nights} Nights)
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="travelStartDate">Preferred Start Date</Label>
                  <Input id="travelStartDate" type="date" {...form.register('travelStartDate')} />
                  {form.formState.errors.travelStartDate && (
                    <p className="text-xs text-destructive">
                      {form.formState.errors.travelStartDate.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="b-adults">Adults</Label>
                  <Input id="b-adults" type="number" min={1} max={20} {...form.register('adults')} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="b-children">Children</Label>
                  <Input id="b-children" type="number" min={0} max={15} {...form.register('children')} />
                </div>
              </div>

              <div className="border-t border-ivory-300 pt-6 space-y-4">
                <h3 className="font-serif text-2xl text-forest-950">Lead Traveler Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="b-fullName">Full Name</Label>
                    <Input id="b-fullName" {...form.register('fullName')} />
                    {form.formState.errors.fullName && (
                      <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="b-email">Email</Label>
                    <Input id="b-email" type="email" {...form.register('email')} />
                    {form.formState.errors.email && (
                      <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="b-phone">Phone / WhatsApp</Label>
                    <Input id="b-phone" {...form.register('phone')} />
                    {form.formState.errors.phone && (
                      <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="b-country">Country of Residence</Label>
                    <Input id="b-country" {...form.register('country')} />
                    {form.formState.errors.country && (
                      <p className="text-xs text-destructive">{form.formState.errors.country.message}</p>
                    )}
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="b-nationality">Nationality (Required for National Park Permits)</Label>
                    <Input id="b-nationality" {...form.register('nationality')} />
                    {form.formState.errors.nationality && (
                      <p className="text-xs text-destructive">
                        {form.formState.errors.nationality.message}
                      </p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="b-requests">Traveler Notes & Special Requests</Label>
                  <Textarea
                    id="b-requests"
                    placeholder="Rooming preferences, dietary needs, flight arrival details..."
                    {...form.register('specialRequests')}
                  />
                </div>
              </div>

              {errorMsg && (
                <p className="text-sm text-destructive bg-red-50 border border-red-200 p-3">
                  {errorMsg}
                </p>
              )}

              <Button type="submit" variant="primary" size="lg" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            {/* Booking Summary Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="border border-ivory-300 bg-ivory-50 p-7 space-y-5">
                <p className="eyebrow">Booking Summary</p>
                {selectedTour && (
                  <>
                    <h3 className="font-serif text-2xl text-forest-950">{selectedTour.title}</h3>
                    <div className="space-y-2 text-sm text-charcoal-600 border-y border-ivory-300 py-4">
                      <div className="flex justify-between">
                        <span>Duration</span>
                        <span className="font-medium text-forest-950">
                          {selectedTour.days} Days / {selectedTour.nights} Nights
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Travelers</span>
                        <span className="font-medium text-forest-950">
                          {watchedAdults} Adult(s), {watchedChildren} Child(ren)
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Pricing</span>
                        <span className="font-medium text-forest-950">
                          {formatMoney(selectedTour.price, selectedTour.currency) ||
                            'Confirmed via Quotation'}
                        </span>
                      </div>
                    </div>
                  </>
                )}

                <div className="space-y-3 text-xs text-charcoal-600">
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 text-forest-700 mt-0.5 shrink-0" />
                    <span>
                      Availability is verified manually by our Zanzibar team before confirmation.
                    </span>
                  </div>
                  <div className="flex items-start gap-2 bg-ivory-200/80 p-3">
                    <Info className="h-4 w-4 text-gold-600 mt-0.5 shrink-0" />
                    <span>
                      Online Payment Gateway:{' '}
                      <strong>
                        {paymentMode === 'unconfigured'
                          ? 'Awaiting Configuration (Inquiry & Invoice Flow Active)'
                          : paymentMode.toUpperCase()}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </EditorialSection>
    </>
  );
}
