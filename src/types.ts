export type Language = 'en' | 'kn' | 'hi';

export type WorkspaceId = 'portal' | 'vault' | 'admin' | 'impact';

export type PropertyStatus = 'PAID' | 'PENDING' | 'OVERDUE';

export type PropertyCategory = 'Residential' | 'Commercial';

export type WardKey = 'ward1' | 'ward2' | 'ward3' | 'ward4';

export type PaymentMethodType = 'UPI QR' | 'UPI ID' | 'Card';

export interface TaxBreakdown {
  baseTax: number;
  sanitationCess: number;
  latePenalty: number;
  totalDue: number;
}

export interface PaymentHistoryItem {
  fiscalYear: string;
  transactionHash: string;
  paidAt: string;
  method: PaymentMethodType;
  amount: number;
  status: 'PAID';
}

export interface PropertyRecord {
  id: string;
  ownerName: string;
  wardKey: WardKey;
  wardDisplay: string;
  category: PropertyCategory;
  areaSqFt: number;
  aadhaarLast4: string;
  status: PropertyStatus;
  monthsOverdue: number;
  transactionHash?: string;
  paidAt?: string;
  paymentMethod?: PaymentMethodType;
  noticeDispatched?: boolean;
  paymentHistory: PaymentHistoryItem[];
}
