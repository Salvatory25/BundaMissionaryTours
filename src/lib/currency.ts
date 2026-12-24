export type SupportedCurrency = 'USD' | 'EUR' | 'TZS' | string;

export type PricingBasis =
  | 'per_person'
  | 'per_group'
  | 'per_vehicle'
  | 'fixed_package'
  | 'starting_from'
  | 'custom_quote';

/**
 * Formats a monetary value strictly in its stored currency.
 * Never performs silent or invented currency conversions.
 */
export function formatMoney(
  amount: number | null | undefined,
  currency: SupportedCurrency = 'USD',
  locale = 'en-US'
): string | null {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return null;
  }

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: currency === 'TZS' ? 0 : 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toLocaleString(locale)}`;
  }
}

export function formatPricingBasis(basis: PricingBasis): string {
  switch (basis) {
    case 'per_person':
      return 'per person';
    case 'per_group':
      return 'per group';
    case 'per_vehicle':
      return 'per vehicle';
    case 'fixed_package':
      return 'package';
    case 'starting_from':
      return 'starting from';
    case 'custom_quote':
    default:
      return 'custom quotation';
  }
}
