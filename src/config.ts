const config = {
  baseUrl: import.meta.env.VITE_API_BASE_URL as string,
  siteName: (import.meta.env.VITE_SITE_NAME as string) || 'MytelPay',
  siteUrl: (import.meta.env.VITE_SITE_URL as string) || 'https://mytelpay.com.mm',
  defaultDescription:
    (import.meta.env.VITE_DEFAULT_DESCRIPTION as string) ||
    "Myanmar's leading mobile payment platform. Send money, pay bills, top-up, and more with MytelPay.",
  defaultOgImage:
    (import.meta.env.VITE_DEFAULT_OG_IMAGE as string) || '/assets/images/mytelpay-logo.svg',
  keywords:
    (import.meta.env.VITE_KEYWORDS as string) ||
    'MytelPay, mobile payment, digital wallet, Myanmar, money transfer, bill payment, top-up',
  author: (import.meta.env.VITE_AUTHOR as string) || 'Mytel Wallet International Myanmar Co, LTD',
  address: {
    streetAddress: (import.meta.env.VITE_ADDRESS_STREET as string) || 'No. 61-63, Zoological Garden Road',
    addressLocality: (import.meta.env.VITE_ADDRESS_LOCALITY as string) || 'Dagon Township',
    addressRegion: (import.meta.env.VITE_ADDRESS_REGION as string) || 'Yangon',
    addressCountry: (import.meta.env.VITE_ADDRESS_COUNTRY as string) || 'Myanmar',
  },
  contactPoint: {
    telephone: (import.meta.env.VITE_CONTACT_TELEPHONE as string) || '999 / 09688000999',
    contactType: (import.meta.env.VITE_CONTACT_TYPE as string) || 'customer service',
    mail: (import.meta.env.VITE_CONTACT_EMAIL as string),
    complianceMail: (import.meta.env.VITE_CONTACT_COMPLIANCE_EMAIL as string),
  },
  sameAs: ((import.meta.env.VITE_SAME_AS as string) || 'https://www.facebook.com/mytelpay').split(','),
  appDownloadUrl: import.meta.env.VITE_APP_DOWNLOAD_URL as string,
  appDownloadQr: import.meta.env.VITE_APP_DOWNLOAD_QR as string,
  careersEmail: (import.meta.env.VITE_CAREERS_EMAIL as string) || 'hr@mytel.com.mm',
};

export default config;
