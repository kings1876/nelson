export type OrderStatus = 'pending' | 'payment-sent' | 'payment-confirmed';
export type EnquiryType = 'contact' | 'finance';
export type EnquiryStatus = 'new' | 'replied';

export interface PaymentField {
  label: string;
  value: string;
}

export interface PaymentDetails {
  methodId: string;
  fields: PaymentField[];
  sentAt: string;
}

export interface StoredOrder {
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  company?: string;
  zipCode?: string;
  items: Array<{ name: string; quantity: number; priceRange?: string }>;
  amountDue: number | null;
  notes?: string;
  meta?: Record<string, string>;
  status: OrderStatus;
  channel: 'email' | 'whatsapp';
  createdAt: string;
  paymentDetails?: PaymentDetails;
}

export interface StoredEnquiry {
  id: string;
  type: EnquiryType;
  name: string;
  email: string;
  phone?: string;
  message: string;
  meta?: Record<string, string>;
  status: EnquiryStatus;
  createdAt: string;
}
