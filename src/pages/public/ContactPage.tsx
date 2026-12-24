import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageHero } from '@/components/layout/PageHero';
import { EditorialSection } from '@/components/marketing/EditorialSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { SeoHead } from '@/lib/seo';
import type { SupportedLanguage } from '@/lib/i18n';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { usePageContent, usePublicSiteSettings } from '@/hooks/usePublicContent';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  subject: z.string().min(3, 'Please enter a subject'),
  message: z.string().min(10, 'Please enter at least 10 characters'),
  honeypot: z.string().max(0).optional(),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactPage() {
  const { lang } = useOutletContext<{ lang: SupportedLanguage }>();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { fullName: '', email: '', phone: '', subject: '', message: '', honeypot: '' },
  });

  const { data: settings } = usePublicSiteSettings();
  const { data: page } = usePageContent('contact');
  const contactEmail = settings?.contact_email || 'Pending official client email';
  const whatsappNumber = (settings?.whatsapp_number || '').replace(/[^\d]/g, '');
  const officeAddress = settings?.office_address || 'Zanzibar, Tanzania';

  const onSubmit = async (values: ContactFormValues) => {
    if (values.honeypot) return;
    if (isSupabaseConfigured && supabase) {
      await supabase.functions.invoke('submit-inquiry', {
        body: {
          fullName: values.fullName,
          email: values.email,
          phone: values.phone || '',
          country: 'Not specified',
          experiences: ['General Contact'],
          specialRequests: `[${values.subject}] ${values.message}`,
          language: lang,
        },
      });
    }
    setSubmitted(true);
  };

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Contact Bunda Missionary Tours in Zanzibar, Tanzania for safari inquiries, Zanzibar excursions, and custom travel planning."
        lang={lang}
        canonicalPath="/contact"
      />

      <PageHero
        lang={lang}
        eyebrow="Get In Touch"
        title={page?.hero_title || 'Contact Us'}
        subtitle={
          page?.hero_subtitle ||
          'Reach our team in Zanzibar, Tanzania for personalized guidance on safaris, island holidays, and group travel.'
        }
        image={
          page?.hero_image ||
          'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=80'
        }
        breadcrumbs={[{ label: 'Contact Us' }]}
      />

      <EditorialSection tone="ivory">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="editorial-heading-md text-forest-950">Zanzibar Office</h2>
            <p className="text-sm leading-relaxed text-charcoal-600">
              We respond promptly to all international travel inquiries. Official phone, WhatsApp,
              street address, and email credentials are configurable in Website Settings.
            </p>
            <div className="space-y-4 pt-2 text-sm text-charcoal-700">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-gold-600 mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-forest-950">Location</p>
                  <p className="text-charcoal-500">{officeAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-gold-600 mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-forest-950">Email</p>
                  <p className="text-charcoal-500">{contactEmail}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-gold-600 mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-forest-950">Phone / WhatsApp</p>
                  <p className="text-charcoal-500">
                    {whatsappNumber ? `+${whatsappNumber}` : 'Pending official client number'}
                  </p>
                </div>
              </div>
            </div>

            {whatsappNumber && (
              <Button asChild variant="outline" className="mt-4">
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            )}
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-forest-800/30 bg-ivory-50 p-10 text-center space-y-4">
                <CheckCircle2 className="h-10 w-10 text-forest-800 mx-auto" />
                <h3 className="font-serif text-2xl text-forest-950">Message Received</h3>
                <p className="text-sm text-charcoal-600">
                  Thank you for contacting Bunda Missionary Tours. Our team will respond shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="border border-ivory-300 bg-ivory-50 p-7 sm:p-9 space-y-5"
                noValidate
              >
                <input type="text" className="hidden" tabIndex={-1} {...form.register('honeypot')} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="c-name">Full Name</Label>
                    <Input id="c-name" {...form.register('fullName')} />
                    {form.formState.errors.fullName && (
                      <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="c-email">Email</Label>
                    <Input id="c-email" type="email" {...form.register('email')} />
                    {form.formState.errors.email && (
                      <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="c-phone">Phone / WhatsApp (Optional)</Label>
                    <Input id="c-phone" {...form.register('phone')} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="c-subject">Subject</Label>
                    <Input id="c-subject" {...form.register('subject')} />
                    {form.formState.errors.subject && (
                      <p className="text-xs text-destructive">{form.formState.errors.subject.message}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="c-message">Message</Label>
                  <Textarea id="c-message" {...form.register('message')} />
                  {form.formState.errors.message && (
                    <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
                  )}
                </div>
                <Button type="submit" variant="primary" size="lg" disabled={form.formState.isSubmitting}>
                  Send Message
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </EditorialSection>
    </>
  );
}
