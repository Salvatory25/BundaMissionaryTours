import { Link } from 'react-router-dom';
import { FileSpreadsheet, Mail, MessageCircle, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CustomerContactActionsProps {
  customerId?: string | null;
  inquiryId?: string | null;
  fullName: string;
  email?: string | null;
  phone?: string | null;
  referenceCode?: string | null;
  showQuoteButton?: boolean;
}

export function CustomerContactActions({
  customerId,
  inquiryId,
  fullName,
  email,
  phone,
  referenceCode,
  showQuoteButton = true,
}: CustomerContactActionsProps) {
  const digits = (phone || '').replace(/[^\d]/g, '');
  const greeting = referenceCode
    ? `Hello ${fullName}, thank you for contacting Bunda Missionary Tours in Arusha regarding your request (${referenceCode}). How can we help you finalize your Tanzania journey?`
    : `Hello ${fullName}, greetings from Bunda Missionary Tours in Arusha, Tanzania! We are reaching out regarding your Tanzania & Zanzibar travel plans.`;

  const whatsappUrl = digits ? `https://wa.me/${digits}?text=${encodeURIComponent(greeting)}` : null;
  const emailSubject = referenceCode
    ? `Your Tanzania & Zanzibar Request (${referenceCode}) — Bunda Missionary Tours`
    : 'Your Tanzania & Zanzibar Journey — Bunda Missionary Tours';
  const mailtoUrl = email
    ? `mailto:${email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(greeting)}`
    : null;

  const quoteParams = new URLSearchParams();
  if (customerId) quoteParams.set('customer', customerId);
  if (inquiryId) quoteParams.set('inquiry', inquiryId);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {whatsappUrl && (
        <Button
          asChild
          size="sm"
          className="h-8 px-2.5 text-[11px] bg-[#25D366] hover:bg-[#1fb858] text-white border-[#25D366]"
          title={`WhatsApp ${fullName}`}
        >
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
        </Button>
      )}

      {digits && (
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-8 px-2.5 text-[11px]"
          title={`Call ${phone}`}
        >
          <a href={`tel:${phone}`}>
            <Phone className="h-3.5 w-3.5 text-olive-700" />
            Call
          </a>
        </Button>
      )}

      {mailtoUrl && (
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-8 px-2.5 text-[11px]"
          title={`Email ${email}`}
        >
          <a href={mailtoUrl}>
            <Mail className="h-3.5 w-3.5 text-gold-600" />
            Email
          </a>
        </Button>
      )}

      {showQuoteButton && customerId && (
        <Button asChild variant="subtle" size="sm" className="h-8 px-2.5 text-[11px]">
          <Link to={`/matata/quotations?${quoteParams.toString()}`}>
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Quote
          </Link>
        </Button>
      )}
    </div>
  );
}
