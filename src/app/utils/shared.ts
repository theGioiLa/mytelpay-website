import 'react-i18next';

export const SERVICE_CODE_ROUTES: Record<string, string> = {
  Transfer_money: '/services/transfer-money',
  QR_Pay: '/services/qr-pay',
  Topup: '/services/top-up',
  Games_Utility: '/services/game-utility',
  'E-Commerce': '/services/e-commerce',
  Payment_Billing: '/services/payment-billing',
};

export const skeletonSx = {
  backgroundColor: 'color-mix(in srgb, var(--primary) 15%, transparent)',
  '&::after': {
    background: 'linear-gradient(90deg, transparent, color-mix(in srgb, var(--primary) 25%, transparent), transparent)',
  },
};

export function formatDate(dateString: string): string {
  try {
    const [datePart] = dateString.split(' ');
    const [year, month, day] = datePart.split('-');
    const fullYear = year.length === 2 ? `20${year}` : year;
    const date = new Date(`${fullYear}-${month}-${day}`);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
}

export function localeContent<T extends { titleMm?: string | null; shortDescriptionMm?: string | null; contentMm?: string | null }>(
  item: T,
  field: 'title' | 'shortDescription' | 'content',
  lang: string,
): string | null {
  const mmField = `${field}Mm` as keyof T;
  const enValue = item[field] as string | null;
  const mmValue = item[mmField] as string | null;
  if (lang === 'my' && mmValue) return mmValue;
  return enValue;
}
