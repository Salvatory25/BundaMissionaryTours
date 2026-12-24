export type PaymentProviderCode = 'unconfigured' | 'pesapal' | 'dpo' | 'flutterwave' | 'stripe';

export interface PaymentInitRequest {
  bookingId: string;
  amount: number;
  currency: string;
  paymentType: 'deposit' | 'balance' | 'full';
  customerEmail: string;
}

export interface PaymentInitResponse {
  configured: boolean;
  provider: PaymentProviderCode;
  redirectUrl?: string;
  paymentReference?: string;
  message: string;
}

export function getPaymentGatewayStatus(): {
  mode: string;
  configured: boolean;
  label: string;
} {
  const mode = (import.meta.env.VITE_PAYMENT_MODE as string | undefined) || 'unconfigured';
  if (mode === 'live') {
    return { mode, configured: true, label: 'Live Gateway Active' };
  }
  if (mode === 'sandbox') {
    return { mode, configured: true, label: 'Sandbox Test Mode Active' };
  }
  return {
    mode: 'unconfigured',
    configured: false,
    label: 'Awaiting Merchant Gateway Configuration',
  };
}

/**
 * Payment initialization abstraction.
 * Never simulates a successful real payment when credentials are unconfigured.
 */
export async function initializePayment(_req: PaymentInitRequest): Promise<PaymentInitResponse> {
  const status = getPaymentGatewayStatus();
  if (!status.configured) {
    return {
      configured: false,
      provider: 'unconfigured',
      message:
        'Online payment gateway is awaiting merchant credentials. Please use the inquiry & invoice workflow until configured.',
    };
  }

  return {
    configured: true,
    provider: 'unconfigured',
    message: 'Invoke Supabase Edge Function create-payment-session once merchant adapter is bound.',
  };
}
