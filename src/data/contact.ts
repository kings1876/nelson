export const PHONE_DISPLAY = '(872) 265-1751';
export const PHONE_TEL = 'tel:+18722651751';
export const PHONE_E164 = '+1-872-265-1751';
export const WHATSAPP_URL = 'https://wa.me/18722651751';
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61597210847938';
export const X_URL = 'https://x.com/TambignuiNajrs';
export const EMAIL_ADDRESS = 'contact@uscontainersolutions.com';
export const EMAIL_MAILTO = 'mailto:contact@uscontainersolutions.com';
export const HOURS_DISPLAY = 'Mon–Fri 8:00 AM – 6:00 PM CT · Sat 9:00 AM – 2:00 PM CT';

export const SITE_NAME = 'US Container Solutions';
export const SITE_URL = 'https://uscontainersolutions.com';
export const ORDER_PREFIX = 'USCS';

export interface PaymentMethod {
  id: string;
  label: string;
  opening: string;
}

// Single config block for the reply portal: emails, admin accent and WhatsApp all read from here.
export const REPLY = {
  brand: { primary: '#ED8936', headerDark: '#0A2342' },
  currency: { code: 'USD', symbol: '$', locale: 'en-US' },
  channels: { email: EMAIL_ADDRESS, whatsapp: '+18722651751' },
  headerTagline: 'Shipping Containers · Nationwide Delivery',
  dispatchLine: 'We schedule delivery from the nearest US hub once payment clears.',
  paymentMethods: [
    { id: 'bank-transfer', label: 'Bank Transfer (ACH / Wire)', opening: 'Please send your payment by bank transfer using the details below.' },
    { id: 'payment-link', label: 'Online Payment Link', opening: 'Please complete your payment using the secure link below.' },
    { id: 'other', label: 'Other', opening: 'Please send your payment using the details below.' },
  ] as PaymentMethod[],
};
