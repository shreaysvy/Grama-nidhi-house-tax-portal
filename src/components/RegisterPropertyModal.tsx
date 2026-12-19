import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { PropertyCategory, PropertyStatus, WardKey } from '../types';
import { calculatePropertyTax, formatINR, WARD_LIST } from '../context/PropertyContext';
import { useLanguage } from '../context/LanguageContext';

interface RegisterPropertyModalProps {
  open: boolean;
  existingIds: string[];
  onClose: () => void;
  onRegister: (input: {
    id: string;
    ownerName: string;
    wardKey: WardKey;
    category: PropertyCategory;
    areaSqFt: number;
    aadhaarLast4: string;
    status: PropertyStatus;
    monthsOverdue: number;
  }) => void;
}

export const RegisterPropertyModal: React.FC<RegisterPropertyModalProps> = ({
  open,
  existingIds,
  onClose,
  onRegister,
}) => {
  const { t } = useLanguage();
  const nextNumber = existingIds.length + 1;
  const suggestedId = `SJC-2026-${String(nextNumber).padStart(3, '0')}`;

  const [propertyId, setPropertyId] = useState(suggestedId);
  const [ownerName, setOwnerName] = useState('');
  const [wardKey, setWardKey] = useState<WardKey>('ward2');
  const [areaSqFt, setAreaSqFt] = useState(1250);
  const [category, setCategory] = useState<PropertyCategory>('Residential');
  const [aadhaarLast4, setAadhaarLast4] = useState('');
  const [status, setStatus] = useState<PropertyStatus>('PENDING');
  const [monthsOverdue, setMonthsOverdue] = useState(2);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setPropertyId(`SJC-2026-${String(existingIds.length + 1).padStart(3, '0')}`);
      setError('');
    }
  }, [open, existingIds.length]);

  if (!open) return null;

  const effectiveOverdue = status === 'OVERDUE' ? Math.max(1, monthsOverdue) : 0;
  const tax = calculatePropertyTax(areaSqFt, category, effectiveOverdue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanId = propertyId.trim().toUpperCase();
    if (!cleanId) {
      setError(t.admin.modal.errIdRequired);
      return;
    }
    if (existingIds.includes(cleanId)) {
      setError(t.admin.modal.errIdDuplicate);
      return;
    }
    if (!ownerName.trim()) {
      setError(t.admin.modal.errOwnerRequired);
      return;
    }
    if (!/^\d{4}$/.test(aadhaarLast4.trim())) {
      setError(t.admin.modal.errAadhaarInvalid);
      return;
    }

    onRegister({
      id: cleanId,
      ownerName: ownerName.trim(),
      wardKey,
      category,
      areaSqFt: Number(areaSqFt),
      aadhaarLast4: aadhaarLast4.trim(),
      status,
      monthsOverdue: effectiveOverdue,
    });

    setOwnerName('');
    setAadhaarLast4('');
    setError('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="register-modal-title"
      className="fixed inset-0 z-50 bg-white/80 backdrop-blur-md flex items-center justify-center p-4"
    >
      <div className="w-full max-w-xl bg-surface border border-border-strong border-t-[3px] border-t-primary rounded-md shadow-[0_20px_50px_-16px_rgba(17,24,21,0.16)] overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-border-hairline flex items-center justify-between bg-surface-recessed">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-gold-light block indic-safe">
              {t.admin.modal.eyebrow}
            </span>
            <h2
              id="register-modal-title"
              className="font-headline text-headline-md text-on-surface indic-safe"
            >
              {t.admin.modal.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.admin.modal.cancelBtn}
            className="p-1.5 rounded-sm text-on-surface-muted hover:text-on-surface hover:bg-surface border border-transparent hover:border-border-hairline"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          {error && (
            <div className="px-3.5 py-2.5 rounded-sm bg-danger-tint border border-danger/40 text-danger font-body text-body-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface indic-safe">
                {t.admin.modal.propertyIdLabel}
              </span>
              <input
                type="text"
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
                className="px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline font-mono text-mono-sm text-on-surface focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface indic-safe">
                {t.admin.modal.aadhaarLabel}
              </span>
              <input
                type="text"
                maxLength={4}
                placeholder="4821"
                value={aadhaarLast4}
                onChange={(e) => setAadhaarLast4(e.target.value.replace(/\D/g, ''))}
                className="px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline font-mono text-mono-sm text-on-surface focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface indic-safe">
                {t.admin.modal.ownerLabel}
              </span>
              <input
                type="text"
                placeholder={t.admin.modal.ownerPlaceholder}
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline font-body text-body-sm text-on-surface focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface indic-safe">
                {t.admin.modal.wardLabel}
              </span>
              <select
                value={wardKey}
                onChange={(e) => setWardKey(e.target.value as WardKey)}
                className="px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline font-body text-body-sm text-on-surface focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              >
                {WARD_LIST.map((w) => (
                  <option key={w.key} value={w.key}>
                    {t.enums.wards[w.key]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface indic-safe">
                {t.admin.modal.areaLabel}
              </span>
              <input
                type="number"
                min={300}
                max={10000}
                step={50}
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(Math.max(300, Number(e.target.value) || 300))}
                className="px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline font-mono text-mono-sm text-on-surface focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface indic-safe">
                {t.admin.modal.categoryLabel}
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                className="px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline font-body text-body-sm text-on-surface focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="Residential">{t.enums.category.Residential}</option>
                <option value="Commercial">{t.enums.category.Commercial}</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface indic-safe">
                {t.admin.modal.statusLabel}
              </span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PropertyStatus)}
                className="px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline font-body text-body-sm text-on-surface focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              >
                <option value="PENDING">{t.enums.status.PENDING}</option>
                <option value="OVERDUE">{t.enums.status.OVERDUE}</option>
                <option value="PAID">{t.enums.status.PAID}</option>
              </select>
            </label>
          </div>

          {status === 'OVERDUE' && (
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-on-surface indic-safe">
                {t.admin.modal.overdueMonthsLabel}
              </span>
              <input
                type="number"
                min={1}
                max={24}
                value={monthsOverdue}
                onChange={(e) => setMonthsOverdue(Math.max(1, Number(e.target.value) || 1))}
                className="w-36 px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline font-mono text-mono-sm text-on-surface focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </label>
          )}

          {/* Live deterministic tax preview */}
          <div className="bg-gold-wash border border-gold-light/35 rounded-sm p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-5 text-body-sm">
              <div>
                <span className="text-on-surface-muted block text-label-sm indic-safe">
                  {t.admin.modal.previewBase}
                </span>
                <span className="font-mono font-semibold text-on-surface tabular-nums">
                  {formatINR(tax.baseTax)}
                </span>
              </div>
              <div>
                <span className="text-on-surface-muted block text-label-sm indic-safe">
                  {t.admin.modal.previewCess}
                </span>
                <span className="font-mono font-semibold text-on-surface tabular-nums">
                  {formatINR(tax.sanitationCess)}
                </span>
              </div>
              <div>
                <span className="text-on-surface-muted block text-label-sm indic-safe">
                  {t.admin.modal.previewPenalty}
                </span>
                <span className="font-mono font-semibold text-danger tabular-nums">
                  {formatINR(tax.latePenalty)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-gold-light block text-label-sm uppercase indic-safe">
                {t.admin.modal.previewTotal}
              </span>
              <span className="font-mono text-mono-lg text-primary tabular-nums">
                {formatINR(tax.totalDue)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-border-hairline">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-sm border border-border-hairline text-on-surface hover:bg-surface-recessed font-label text-label-lg indic-safe"
            >
              {t.admin.modal.cancelBtn}
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-sm bg-primary text-on-primary border border-primary hover:bg-primary-hover font-label text-label-lg indic-safe"
            >
              {t.admin.modal.submitBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
