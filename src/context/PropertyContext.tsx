import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  PaymentMethodType,
  PropertyCategory,
  PropertyRecord,
  PropertyStatus,
  TaxBreakdown,
  WardKey,
} from '../types';

const LEDGER_STORAGE_KEY = 'grama_nidhi_properties_v2';

/**
 * Shared pure deterministic house tax calculation engine
 * used across Citizen Portal, Payment Vault, Admin DCB Dashboard, and Register Property Modal.
 */
export function calculatePropertyTax(
  areaSqFt: number,
  category: PropertyCategory,
  monthsOverdue: number
): TaxBreakdown {
  const baseTax = Math.round(areaSqFt * (category === 'Commercial' ? 2.4 : 1.2));
  const sanitationCess = Math.round(baseTax * 0.05);
  const latePenalty = Math.round(baseTax * 0.02 * Math.max(0, monthsOverdue));
  const totalDue = baseTax + sanitationCess + latePenalty;
  return { baseTax, sanitationCess, latePenalty, totalDue };
}

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

export const WARD_LIST: { key: WardKey; display: string }[] = [
  { key: 'ward1', display: 'Ward 1, Chikkaballapur' },
  { key: 'ward2', display: 'Ward 2, Nandi Cross' },
  { key: 'ward3', display: 'Ward 3, Agalagurki' },
  { key: 'ward4', display: 'Ward 4, Muddenahalli' },
];

export const INITIAL_PROPERTIES: PropertyRecord[] = [
  {
    id: 'SJC-2026-001',
    ownerName: 'Ramesh Gowda',
    wardKey: 'ward1',
    wardDisplay: 'Ward 1, Chikkaballapur',
    category: 'Residential',
    areaSqFt: 1200,
    aadhaarLast4: '4821',
    status: 'PAID',
    monthsOverdue: 0,
    transactionHash: 'TXN-GN26-9F4A2C',
    paidAt: '14 Oct 2026, 10:22 IST',
    paymentMethod: 'UPI QR',
    paymentHistory: [
      {
        fiscalYear: '2026–2027',
        transactionHash: 'TXN-GN26-9F4A2C',
        paidAt: '14 Oct 2026',
        method: 'UPI QR',
        amount: calculatePropertyTax(1200, 'Residential', 0).totalDue,
        status: 'PAID',
      },
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-884120',
        paidAt: '18 May 2025',
        method: 'UPI QR',
        amount: 1480,
        status: 'PAID',
      },
      {
        fiscalYear: '2024–2025',
        transactionHash: 'TXN-GN24-619044',
        paidAt: '09 Jun 2024',
        method: 'UPI ID',
        amount: 1410,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-002',
    ownerName: 'Lakshmi Devi',
    wardKey: 'ward1',
    wardDisplay: 'Ward 1, Chikkaballapur',
    category: 'Residential',
    areaSqFt: 950,
    aadhaarLast4: '7392',
    status: 'PENDING',
    monthsOverdue: 0,
    paymentHistory: [
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-771204',
        paidAt: '22 Apr 2025',
        method: 'UPI ID',
        amount: 1140,
        status: 'PAID',
      },
      {
        fiscalYear: '2024–2025',
        transactionHash: 'TXN-GN24-502891',
        paidAt: '11 May 2024',
        method: 'UPI QR',
        amount: 1095,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-003',
    ownerName: 'Venkatesh Murthy',
    wardKey: 'ward2',
    wardDisplay: 'Ward 2, Nandi Cross',
    category: 'Commercial',
    areaSqFt: 1800,
    aadhaarLast4: '6104',
    status: 'PAID',
    monthsOverdue: 0,
    transactionHash: 'TXN-GN26-4D8E19',
    paidAt: '06 Nov 2026, 15:40 IST',
    paymentMethod: 'Card',
    paymentHistory: [
      {
        fiscalYear: '2026–2027',
        transactionHash: 'TXN-GN26-4D8E19',
        paidAt: '06 Nov 2026',
        method: 'Card',
        amount: calculatePropertyTax(1800, 'Commercial', 0).totalDue,
        status: 'PAID',
      },
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-441092',
        paidAt: '19 May 2025',
        method: 'Card',
        amount: 4380,
        status: 'PAID',
      },
      {
        fiscalYear: '2024–2025',
        transactionHash: 'TXN-GN24-309811',
        paidAt: '28 May 2024',
        method: 'UPI QR',
        amount: 4200,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-004',
    ownerName: 'Manjunath Reddy',
    wardKey: 'ward2',
    wardDisplay: 'Ward 2, Nandi Cross',
    category: 'Residential',
    areaSqFt: 1450,
    aadhaarLast4: '9053',
    status: 'OVERDUE',
    monthsOverdue: 5,
    paymentHistory: [
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-601944',
        paidAt: '25 Jun 2025',
        method: 'UPI QR',
        amount: 1790,
        status: 'PAID',
      },
      {
        fiscalYear: '2024–2025',
        transactionHash: 'TXN-GN24-228710',
        paidAt: '17 Jul 2024',
        method: 'UPI ID',
        amount: 1720,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-005',
    ownerName: 'Savitha Kumari',
    wardKey: 'ward3',
    wardDisplay: 'Ward 3, Agalagurki',
    category: 'Residential',
    areaSqFt: 1100,
    aadhaarLast4: '3318',
    status: 'OVERDUE',
    monthsOverdue: 8,
    paymentHistory: [
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-390211',
        paidAt: '03 Aug 2025',
        method: 'UPI QR',
        amount: 1350,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-006',
    ownerName: 'Suresh Babu',
    wardKey: 'ward3',
    wardDisplay: 'Ward 3, Agalagurki',
    category: 'Commercial',
    areaSqFt: 2200,
    aadhaarLast4: '8470',
    status: 'PENDING',
    monthsOverdue: 0,
    paymentHistory: [
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-912040',
        paidAt: '12 May 2025',
        method: 'Card',
        amount: 5410,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-007',
    ownerName: 'Padmavathi N',
    wardKey: 'ward4',
    wardDisplay: 'Ward 4, Muddenahalli',
    category: 'Residential',
    areaSqFt: 880,
    aadhaarLast4: '5269',
    status: 'PAID',
    monthsOverdue: 0,
    transactionHash: 'TXN-GN26-6A1B55',
    paidAt: '21 Oct 2026, 09:15 IST',
    paymentMethod: 'UPI ID',
    paymentHistory: [
      {
        fiscalYear: '2026–2027',
        transactionHash: 'TXN-GN26-6A1B55',
        paidAt: '21 Oct 2026',
        method: 'UPI ID',
        amount: calculatePropertyTax(880, 'Residential', 0).totalDue,
        status: 'PAID',
      },
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-512033',
        paidAt: '10 May 2025',
        method: 'UPI ID',
        amount: 1080,
        status: 'PAID',
      },
      {
        fiscalYear: '2024–2025',
        transactionHash: 'TXN-GN24-119822',
        paidAt: '14 May 2024',
        method: 'UPI QR',
        amount: 1030,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-008',
    ownerName: 'Kiran Kumar S',
    wardKey: 'ward4',
    wardDisplay: 'Ward 4, Muddenahalli',
    category: 'Residential',
    areaSqFt: 1600,
    aadhaarLast4: '1945',
    status: 'OVERDUE',
    monthsOverdue: 3,
    paymentHistory: [
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-649022',
        paidAt: '07 Jun 2025',
        method: 'UPI QR',
        amount: 1980,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-009',
    ownerName: 'Rajeshwari H',
    wardKey: 'ward1',
    wardDisplay: 'Ward 1, Chikkaballapur',
    category: 'Commercial',
    areaSqFt: 1500,
    aadhaarLast4: '2786',
    status: 'PAID',
    monthsOverdue: 0,
    transactionHash: 'TXN-GN26-7C9E82',
    paidAt: '02 Nov 2026, 16:08 IST',
    paymentMethod: 'UPI QR',
    paymentHistory: [
      {
        fiscalYear: '2026–2027',
        transactionHash: 'TXN-GN26-7C9E82',
        paidAt: '02 Nov 2026',
        method: 'UPI QR',
        amount: calculatePropertyTax(1500, 'Commercial', 0).totalDue,
        status: 'PAID',
      },
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-540182',
        paidAt: '10 Jun 2025',
        method: 'UPI QR',
        amount: 3650,
        status: 'PAID',
      },
      {
        fiscalYear: '2024–2025',
        transactionHash: 'TXN-GN24-882019',
        paidAt: '19 May 2024',
        method: 'Card',
        amount: 3500,
        status: 'PAID',
      },
    ],
  },
  {
    id: 'SJC-2026-010',
    ownerName: 'Harish Gowda',
    wardKey: 'ward4',
    wardDisplay: 'Ward 4, Muddenahalli',
    category: 'Residential',
    areaSqFt: 1300,
    aadhaarLast4: '6630',
    status: 'OVERDUE',
    monthsOverdue: 6,
    paymentHistory: [
      {
        fiscalYear: '2025–2026',
        transactionHash: 'TXN-GN25-204198',
        paidAt: '29 Jun 2025',
        method: 'UPI ID',
        amount: 1610,
        status: 'PAID',
      },
    ],
  },
];

function loadSavedProperties(): PropertyRecord[] {
  try {
    const raw = window.localStorage.getItem(LEDGER_STORAGE_KEY);
    if (!raw) return INITIAL_PROPERTIES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length >= 1) {
      return parsed;
    }
  } catch {
    // Fallback to initial seed
  }
  return INITIAL_PROPERTIES;
}

export interface DcbStats {
  totalProperties: number;
  totalDemand: number;
  totalCollected: number;
  totalPending: number;
  complianceRate: number;
  paidCount: number;
  pendingCount: number;
  overdueCount: number;
  wardBreakdown: {
    wardKey: WardKey;
    collected: number;
    pending: number;
  }[];
}

interface PropertyContextValue {
  properties: PropertyRecord[];
  activePropertyId: string;
  activeProperty: PropertyRecord;
  setActivePropertyId: (id: string) => void;
  lookupProperty: (query: string) => PropertyRecord | null;
  payProperty: (id: string, method: PaymentMethodType) => { txnHash: string; paidAt: string };
  registerProperty: (input: {
    id: string;
    ownerName: string;
    wardKey: WardKey;
    category: PropertyCategory;
    areaSqFt: number;
    aadhaarLast4: string;
    status: PropertyStatus;
    monthsOverdue: number;
  }) => void;
  dispatchNotice: (id: string) => void;
  resetDemoData: () => void;
  dcbStats: DcbStats;
}

const PropertyContext = createContext<PropertyContextValue | undefined>(undefined);

function generateHexToken(): string {
  const chars = '0123456789ABCDEF';
  let out = '';
  for (let i = 0; i < 6; i++) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return `TXN-GN26-${out}`;
}

export const PropertyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<PropertyRecord[]>(loadSavedProperties);
  const [activePropertyId, setActivePropertyId] = useState<string>('SJC-2026-004');

  useEffect(() => {
    try {
      window.localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(properties));
    } catch {
      // Ignore storage quota errors
    }
  }, [properties]);

  const activeProperty = useMemo(
    () => properties.find((p) => p.id === activePropertyId) ?? properties[0],
    [properties, activePropertyId]
  );

  const lookupProperty = useCallback(
    (query: string): PropertyRecord | null => {
      const clean = query.trim().toLowerCase();
      if (!clean) return null;
      return (
        properties.find(
          (p) =>
            p.id.toLowerCase() === clean ||
            p.aadhaarLast4 === clean ||
            p.ownerName.toLowerCase().includes(clean)
        ) ?? null
      );
    },
    [properties]
  );

  const payProperty = useCallback(
    (id: string, method: PaymentMethodType): { txnHash: string; paidAt: string } => {
      const txnHash = generateHexToken();
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const timeStr = now.toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      });
      const paidAt = `${dateStr}, ${timeStr} IST`;

      setProperties((prev) =>
        prev.map((prop) => {
          if (prop.id !== id) return prop;
          const tax = calculatePropertyTax(prop.areaSqFt, prop.category, prop.monthsOverdue);
          return {
            ...prop,
            status: 'PAID',
            transactionHash: txnHash,
            paidAt,
            paymentMethod: method,
            paymentHistory: [
              {
                fiscalYear: '2026–2027',
                transactionHash: txnHash,
                paidAt: dateStr,
                method,
                amount: tax.totalDue,
                status: 'PAID',
              },
              ...prop.paymentHistory.filter((h) => h.fiscalYear !== '2026–2027'),
            ],
          };
        })
      );

      return { txnHash, paidAt };
    },
    []
  );

  const registerProperty = useCallback(
    (input: {
      id: string;
      ownerName: string;
      wardKey: WardKey;
      category: PropertyCategory;
      areaSqFt: number;
      aadhaarLast4: string;
      status: PropertyStatus;
      monthsOverdue: number;
    }) => {
      const wardInfo = WARD_LIST.find((w) => w.key === input.wardKey) ?? WARD_LIST[0];
      const effectiveOverdue = input.status === 'OVERDUE' ? Math.max(1, input.monthsOverdue) : 0;
      const tax = calculatePropertyTax(input.areaSqFt, input.category, effectiveOverdue);
      const isPaid = input.status === 'PAID';
      const txnHash = isPaid ? generateHexToken() : undefined;
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const paidAt = isPaid ? `${dateStr}, 10:00 IST` : undefined;

      const record: PropertyRecord = {
        id: input.id.trim().toUpperCase(),
        ownerName: input.ownerName.trim(),
        wardKey: input.wardKey,
        wardDisplay: wardInfo.display,
        category: input.category,
        areaSqFt: input.areaSqFt,
        aadhaarLast4: input.aadhaarLast4.trim(),
        status: input.status,
        monthsOverdue: effectiveOverdue,
        transactionHash: txnHash,
        paidAt,
        paymentMethod: isPaid ? 'UPI QR' : undefined,
        paymentHistory: isPaid && txnHash
          ? [
              {
                fiscalYear: '2026–2027',
                transactionHash: txnHash,
                paidAt: dateStr,
                method: 'UPI QR',
                amount: tax.totalDue,
                status: 'PAID',
              },
            ]
          : [],
      };

      setProperties((prev) => [record, ...prev]);
    },
    []
  );

  const dispatchNotice = useCallback((id: string) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, noticeDispatched: true } : p))
    );
  }, []);

  const resetDemoData = useCallback(() => {
    setProperties(INITIAL_PROPERTIES);
    setActivePropertyId('SJC-2026-004');
    try {
      window.localStorage.setItem(LEDGER_STORAGE_KEY, JSON.stringify(INITIAL_PROPERTIES));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const dcbStats = useMemo<DcbStats>(() => {
    let totalDemand = 0;
    let totalCollected = 0;
    let totalPending = 0;
    let paidCount = 0;
    let pendingCount = 0;
    let overdueCount = 0;

    const wardTotals: Record<WardKey, { collected: number; pending: number }> = {
      ward1: { collected: 0, pending: 0 },
      ward2: { collected: 0, pending: 0 },
      ward3: { collected: 0, pending: 0 },
      ward4: { collected: 0, pending: 0 },
    };

    for (const p of properties) {
      const { totalDue } = calculatePropertyTax(p.areaSqFt, p.category, p.monthsOverdue);
      totalDemand += totalDue;
      if (p.status === 'PAID') {
        totalCollected += totalDue;
        paidCount += 1;
        wardTotals[p.wardKey].collected += totalDue;
      } else {
        totalPending += totalDue;
        if (p.status === 'OVERDUE') {
          overdueCount += 1;
        } else {
          pendingCount += 1;
        }
        wardTotals[p.wardKey].pending += totalDue;
      }
    }

    const complianceRate =
      totalDemand > 0 ? Number(((totalCollected / totalDemand) * 100).toFixed(1)) : 0;

    return {
      totalProperties: properties.length,
      totalDemand,
      totalCollected,
      totalPending,
      complianceRate,
      paidCount,
      pendingCount,
      overdueCount,
      wardBreakdown: (['ward1', 'ward2', 'ward3', 'ward4'] as WardKey[]).map((wk) => ({
        wardKey: wk,
        collected: wardTotals[wk].collected,
        pending: wardTotals[wk].pending,
      })),
    };
  }, [properties]);

  return (
    <PropertyContext.Provider
      value={{
        properties,
        activePropertyId,
        activeProperty,
        setActivePropertyId,
        lookupProperty,
        payProperty,
        registerProperty,
        dispatchNotice,
        resetDemoData,
        dcbStats,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export function useProperties(): PropertyContextValue {
  const ctx = useContext(PropertyContext);
  if (!ctx) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return ctx;
}
