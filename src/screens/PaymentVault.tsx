import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { PaymentMethodType } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { calculatePropertyTax, formatINR, useProperties } from '../context/PropertyContext';
import { handleSheenMouseMove } from '../utils/sheenSpotlight';
import {
  DefaulterStampIcon,
  OfficialMedallionSeal,
  ProtocolCompassIcon,
} from '../components/CivicIcons';

interface PaymentVaultProps {
  onShowToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
}

type PayTab = 'qr' | 'upi' | 'card';

export const PaymentVault: React.FC<PaymentVaultProps> = ({ onShowToast }) => {
  const { t } = useLanguage();
  const { properties, activeProperty, setActivePropertyId, payProperty } = useProperties();

  const [activeTab, setActiveTab] = useState<PayTab>('qr');
  const [upiHandle, setUpiHandle] = useState('manjunath.reddy@okaxis');
  const [cardNumber, setCardNumber] = useState('6074 8812 4091 2201');
  const [cardExpiry, setCardExpiry] = useState('08/29');
  const [cardCvv, setCardCvv] = useState('412');

  // 1.8s Sovereign Gold Laser-Scan Verification Overlay state
  const [verifying, setVerifying] = useState(false);
  const [verifyStep, setVerifyStep] = useState(0);
  const [justStamped, setJustStamped] = useState(false);

  const tax = calculatePropertyTax(
    activeProperty.areaSqFt,
    activeProperty.category,
    activeProperty.monthsOverdue
  );
  const isPaid = activeProperty.status === 'PAID';

  const upiValid = /^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upiHandle.trim());
  const cleanCardDigits = cardNumber.replace(/\D/g, '');
  const cardExpiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry.trim());
  const cardCvvValid = /^\d{3,4}$/.test(cardCvv.trim());
  const cardValid = cleanCardDigits.length === 16 && cardExpiryValid && cardCvvValid;

  useEffect(() => {
    setJustStamped(false);
  }, [activeProperty.id]);

  const handleAuthorize = () => {
    if (isPaid) {
      onShowToast(t.toasts.alreadyPaid, 'info');
      return;
    }
    if (activeTab === 'upi' && !upiValid) {
      onShowToast(t.toasts.invalidUpi, 'warning');
      return;
    }
    if (activeTab === 'card' && !cardValid) {
      onShowToast(t.toasts.invalidCard, 'warning');
      return;
    }

    const method: PaymentMethodType =
      activeTab === 'qr' ? 'UPI QR' : activeTab === 'upi' ? 'UPI ID' : 'Card';

    setVerifying(true);
    setVerifyStep(1);

    window.setTimeout(() => setVerifyStep(2), 580);
    window.setTimeout(() => setVerifyStep(3), 1180);
    window.setTimeout(() => {
      const { txnHash } = payProperty(activeProperty.id, method);
      setVerifying(false);
      setVerifyStep(0);
      setJustStamped(true);
      onShowToast(`${t.toasts.paymentSuccessPrefix} ${txnHash}`, 'success');
    }, 1800);
  };

  const displayTxnHash = activeProperty.transactionHash ?? 'TXN-GN26-PREVIEW';
  const displayTimestamp = activeProperty.paidAt ?? '—';
  const displayMethod = activeProperty.paymentMethod
    ? t.enums.methods[activeProperty.paymentMethod]
    : activeTab === 'qr'
    ? t.enums.methods['UPI QR']
    : activeTab === 'upi'
    ? t.enums.methods['UPI ID']
    : t.enums.methods.Card;

  const handleDownloadVoucher = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>GRAMA NIDHI Official e-Receipt — ${activeProperty.id}</title>
<style>
  body { font-family: "Plus Jakarta Sans", system-ui, sans-serif; background: #FFFFFF; color: #111815; padding: 32px; }
  .sheet { max-width: 680px; margin: 0 auto; background: #FFFFFF; border: 2px solid #CBD2CE; border-top: 4px solid #0F3D31; padding: 28px; }
  .inner { border: 1px solid #B88C32; padding: 24px; }
  .eyebrow { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #855E1B; font-weight: 600; }
  h1 { font-family: Georgia, serif; font-size: 24px; margin: 6px 0 2px; color: #111815; }
  .sub { font-size: 13px; color: #4B5550; margin-bottom: 16px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; border-top: 1px solid #E2E6E4; border-bottom: 1px solid #E2E6E4; padding: 16px 0; margin: 16px 0; font-size: 13px; }
  .label { color: #4B5550; font-size: 12px; }
  .val { font-weight: 600; margin-top: 2px; color: #111815; }
  .mono { font-family: "IBM Plex Mono", monospace; }
  .row { display: flex; justify-content: space-between; margin: 8px 0; font-size: 14px; }
  .total { border-top: 1px solid #E2E6E4; padding-top: 12px; margin-top: 12px; font-weight: 700; font-size: 19px; color: #0F3D31; }
  .footer { margin-top: 22px; padding-top: 14px; border-top: 1px dashed #CBD2CE; font-size: 12px; color: #4B5550; display: flex; justify-content: space-between; }
</style>
</head>
<body>
  <div class="sheet"><div class="inner">
    <div class="eyebrow">${t.vault.receipt.govHeader}</div>
    <h1>${t.vault.receipt.title}</h1>
    <div class="sub">${t.vault.receipt.subtitle} • ${isPaid ? t.vault.receipt.badgeSettled : t.vault.receipt.badgeProvisional}</div>
    <div class="grid">
      <div><div class="label">${t.vault.receipt.txnHashLabel}</div><div class="val mono">${displayTxnHash}</div></div>
      <div><div class="label">${t.vault.receipt.timestampLabel}</div><div class="val mono">${displayTimestamp}</div></div>
      <div><div class="label">${t.vault.receipt.propertyIdLabel}</div><div class="val mono">${activeProperty.id}</div></div>
      <div><div class="label">${t.vault.receipt.assesseeLabel}</div><div class="val">${activeProperty.ownerName}</div></div>
      <div><div class="label">${t.vault.receipt.wardLabel}</div><div class="val">${t.enums.wards[activeProperty.wardKey]}</div></div>
      <div><div class="label">${t.vault.receipt.methodLabel}</div><div class="val">${displayMethod}</div></div>
    </div>
    <div class="row"><span>${t.vault.receipt.baseTaxLabel}</span><span class="mono">${formatINR(tax.baseTax)}</span></div>
    <div class="row"><span>${t.vault.receipt.cessLabel}</span><span class="mono">${formatINR(tax.sanitationCess)}</span></div>
    <div class="row"><span>${t.vault.receipt.penaltyLabel}</span><span class="mono">${formatINR(tax.latePenalty)}</span></div>
    <div class="row total"><span>${isPaid ? t.vault.receipt.totalSettledLabel : t.vault.receipt.totalPayableLabel}</span><span class="mono">${formatINR(tax.totalDue)}</span></div>
    <div class="footer">
      <span>${t.vault.receipt.signedByLine1} ${t.vault.receipt.signedByLine2}</span>
      <span class="mono">${t.vault.receipt.auditStamp}</span>
    </div>
  </div></div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GramaNidhi_eReceipt_${activeProperty.id}_${displayTxnHash}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    onShowToast(`${t.toasts.receiptDownloadedPrefix} ${displayTxnHash}`, 'success');
  };

  return (
    <div className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-10 pb-24 md:pb-12 flex flex-col gap-8">
      {/* Sandbox Simulation Banner + Property Switcher */}
      <section
        id="sandbox-banner"
        className="bg-gold-wash border border-gold-light/40 rounded-md px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print"
      >
        <div className="flex items-start gap-3">
          <ProtocolCompassIcon className="w-5 h-5 text-gold-light shrink-0 mt-0.5" />
          <div>
            <p className="font-label text-label-lg text-on-surface indic-safe">
              {t.vault.sandboxTitle}
            </p>
            <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
              {t.vault.sandboxDesc}
            </p>
          </div>
        </div>

        <label className="flex flex-col sm:flex-row sm:items-center gap-2 shrink-0">
          <span className="font-label text-label-sm text-on-surface-muted whitespace-nowrap indic-safe">
            {t.vault.propertySwitcherLabel}
          </span>
          <select
            value={activeProperty.id}
            onChange={(e) => setActivePropertyId(e.target.value)}
            className="px-3 py-2 rounded-sm bg-surface border border-border-hairline font-mono text-mono-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            {properties.map((p) => {
              const pTax = calculatePropertyTax(p.areaSqFt, p.category, p.monthsOverdue);
              return (
                <option key={p.id} value={p.id}>
                  {p.id} — {p.ownerName} · {formatINR(pTax.totalDue)} ({t.enums.status[p.status]})
                </option>
              );
            })}
          </select>
        </label>
      </section>

      {/* Double-Pay Guard Banner when property is already PAID */}
      {isPaid && (
        <div
          role="status"
          className="bg-success-tint border border-success/45 rounded-md px-6 py-4 flex items-start gap-3 no-print"
        >
          <OfficialMedallionSeal className="w-5 h-5 text-success shrink-0 mt-0.5" />
          <div>
            <p className="font-label text-label-lg text-success indic-safe">
              {t.vault.doublePayTitle}
            </p>
            <p className="font-body text-body-sm text-on-surface-muted mt-0.5">
              {t.vault.doublePayDesc}
            </p>
          </div>
        </div>
      )}

      {/* Balanced 50/50 Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Pure White Card: Sovereign Payment Terminal */}
        <section
          id="payment-terminal"
          onMouseMove={handleSheenMouseMove}
          className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-primary rounded-md p-6 sm:p-7 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col gap-6 no-print"
        >
          <header className="relative z-10">
            <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
              {t.vault.terminalEyebrow}
            </span>
            <h1 className="font-headline text-headline-lg text-on-surface indic-safe">
              {t.vault.terminalTitle}
            </h1>
          </header>

          {/* Underline Payment Tabs */}
          <div className="relative z-10">
            <div
              role="tablist"
              aria-label="Payment methods"
              className="flex items-center gap-6 border-b border-border-hairline overflow-x-auto"
            >
              {(
                [
                  { id: 'qr', label: t.vault.tabQr },
                  { id: 'upi', label: t.vault.tabUpi },
                  { id: 'card', label: t.vault.tabCard },
                ] as { id: PayTab; label: string }[]
              ).map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative pb-3 font-label text-label-lg whitespace-nowrap transition-colors duration-150 indic-safe ${
                      selected
                        ? 'text-primary'
                        : 'text-on-surface-muted hover:text-on-surface'
                    }`}
                  >
                    {tab.label}
                    {selected && (
                      <motion.span
                        layoutId="vaultPayTabUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Panel: UPI QR */}
            {activeTab === 'qr' && (
              <div role="tabpanel" className="pt-6 flex flex-col items-center gap-4">
                <div className="p-4 bg-surface-recessed border border-border-strong rounded-md">
                  <svg
                    className="w-44 h-44 text-primary"
                    viewBox="0 0 120 120"
                    fill="none"
                    aria-label="Deep Cypress UPI QR Code"
                  >
                    <rect x="6" y="6" width="32" height="32" stroke="currentColor" strokeWidth="4" />
                    <rect x="14" y="14" width="16" height="16" fill="currentColor" />
                    <rect x="82" y="6" width="32" height="32" stroke="currentColor" strokeWidth="4" />
                    <rect x="90" y="14" width="16" height="16" fill="currentColor" />
                    <rect x="6" y="82" width="32" height="32" stroke="currentColor" strokeWidth="4" />
                    <rect x="14" y="90" width="16" height="16" fill="currentColor" />
                    <rect x="48" y="10" width="8" height="8" fill="currentColor" />
                    <rect x="62" y="10" width="8" height="8" fill="#855E1B" />
                    <rect x="48" y="24" width="14" height="8" fill="currentColor" />
                    <rect x="10" y="48" width="16" height="8" fill="currentColor" />
                    <rect x="34" y="48" width="10" height="22" fill="currentColor" />
                    <rect x="52" y="48" width="16" height="16" fill="#855E1B" />
                    <rect x="76" y="48" width="14" height="10" fill="currentColor" />
                    <rect x="98" y="48" width="12" height="24" fill="currentColor" />
                    <rect x="50" y="76" width="20" height="8" fill="currentColor" />
                    <rect x="78" y="76" width="12" height="14" fill="currentColor" />
                    <rect x="50" y="96" width="14" height="14" fill="currentColor" />
                    <rect x="74" y="98" width="16" height="12" fill="#855E1B" />
                    <rect x="98" y="96" width="12" height="14" fill="currentColor" />
                  </svg>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted text-center">
                  {t.vault.qrScanHint}{' '}
                  <span className="font-mono text-on-surface">{t.vault.merchantLabel}</span>
                </p>
              </div>
            )}

            {/* Panel: UPI ID */}
            {activeTab === 'upi' && (
              <div role="tabpanel" className="pt-6 flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface indic-safe">
                    {t.vault.upiHandleLabel}
                  </span>
                  <input
                    type="text"
                    value={upiHandle}
                    onChange={(e) => setUpiHandle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-surface-recessed border border-border-hairline font-mono text-mono-md text-on-surface focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                  />
                  <span
                    className={`font-body text-body-sm ${
                      upiValid ? 'text-success' : 'text-danger'
                    }`}
                  >
                    {upiValid ? t.vault.upiValidHint : t.vault.upiInvalidHint}
                  </span>
                </label>
              </div>
            )}

            {/* Panel: Card */}
            {activeTab === 'card' && (
              <div role="tabpanel" className="pt-6 flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface indic-safe">
                    {t.vault.cardNumberLabel}
                  </span>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-sm bg-surface-recessed border border-border-hairline font-mono text-mono-md text-on-surface focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                  />
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-on-surface indic-safe">
                      {t.vault.cardExpiryLabel}
                    </span>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-sm bg-surface-recessed border border-border-hairline font-mono text-mono-md text-on-surface focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-on-surface indic-safe">
                      {t.vault.cardCvvLabel}
                    </span>
                    <input
                      type="password"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-sm bg-surface-recessed border border-border-hairline font-mono text-mono-md text-on-surface focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                    />
                  </label>
                </div>
                {!cardValid && (
                  <p className="font-body text-body-sm text-danger flex items-center gap-1.5">
                    <DefaulterStampIcon className="w-4 h-4 shrink-0" />
                    <span>{t.vault.cardInvalidHint}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={verifying || isPaid}
            onClick={handleAuthorize}
            className={`relative z-10 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm border font-label text-label-lg transition-colors duration-150 indic-safe ${
              isPaid
                ? 'bg-success-tint text-success border-success cursor-not-allowed'
                : 'bg-primary text-on-primary border-primary hover:bg-primary-hover hover:border-gold-light'
            }`}
          >
            <span>
              {isPaid
                ? t.vault.paymentAuthorizedLabel
                : `${t.vault.authorizePayPrefix} ${formatINR(tax.totalDue)}`}
            </span>
          </button>
        </section>

        {/* Right Pure White Card: Sovereign Treasury Official e-Receipt Voucher */}
        <section
          id="official-voucher"
          onMouseMove={handleSheenMouseMove}
          className="sheen-card relative bg-surface border-2 border-border-strong rounded-md p-6 sm:p-7 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)]"
        >
          <div className="border border-gold-dark/55 rounded-sm p-5 sm:p-6 relative overflow-hidden">
            {/* Burnished Gold Circular Medallion Watermark */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute right-5 top-20 w-36 h-36 text-gold-light/10"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="50" cy="50" r="44" />
              <circle cx="50" cy="50" r="36" strokeDasharray="3 3" />
              <path d="M50 18l8 16 18 2-13 12 3 18-16-8-16 8 3-18-13-12 18-2z" />
            </svg>

            <header className="flex flex-wrap items-start justify-between gap-4 border-b border-border-hairline pb-4 mb-5 relative z-10">
              <div>
                <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
                  {t.vault.receipt.govHeader}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface indic-safe">
                  {t.vault.receipt.title}
                </h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  {t.vault.receipt.subtitle}
                </p>
              </div>
              <motion.span
                key={isPaid ? 'settled' : 'provisional'}
                initial={justStamped ? { scale: 1.5, opacity: 0, rotate: -10 } : false}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                className={`px-2.5 py-0.5 rounded-badge border font-label text-label-sm shrink-0 indic-safe ${
                  isPaid
                    ? 'bg-success-tint text-success border-success'
                    : 'bg-gold-wash text-gold-light border-gold-light/50'
                }`}
              >
                {isPaid ? t.vault.receipt.badgeSettled : t.vault.receipt.badgeProvisional}
              </motion.span>
            </header>

            <dl className="grid grid-cols-2 gap-4 text-body-sm pb-5 border-b border-border-hairline relative z-10">
              <div>
                <dt className="text-on-surface-muted">{t.vault.receipt.txnHashLabel}</dt>
                <dd className="font-mono text-mono-sm text-on-surface tabular-nums mt-0.5 break-all">
                  {displayTxnHash}
                </dd>
              </div>
              <div>
                <dt className="text-on-surface-muted">{t.vault.receipt.timestampLabel}</dt>
                <dd className="font-mono text-mono-sm text-on-surface tabular-nums mt-0.5">
                  {displayTimestamp}
                </dd>
              </div>
              <div>
                <dt className="text-on-surface-muted">{t.vault.receipt.propertyIdLabel}</dt>
                <dd className="font-mono text-mono-sm text-on-surface tabular-nums mt-0.5">
                  {activeProperty.id}
                </dd>
              </div>
              <div>
                <dt className="text-on-surface-muted">{t.vault.receipt.assesseeLabel}</dt>
                <dd className="font-body text-body-sm font-semibold text-on-surface mt-0.5">
                  {activeProperty.ownerName}
                </dd>
              </div>
              <div>
                <dt className="text-on-surface-muted">{t.vault.receipt.wardLabel}</dt>
                <dd className="font-body text-body-sm text-on-surface mt-0.5">
                  {t.enums.wards[activeProperty.wardKey]}
                </dd>
              </div>
              <div>
                <dt className="text-on-surface-muted">{t.vault.receipt.methodLabel}</dt>
                <dd className="font-body text-body-sm text-on-surface mt-0.5">
                  {displayMethod}
                </dd>
              </div>
            </dl>

            <div className="py-4 border-b border-border-hairline flex flex-col gap-2 text-body-sm relative z-10">
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-muted">{t.vault.receipt.baseTaxLabel}</span>
                <span className="font-mono tabular-nums text-on-surface">
                  {formatINR(tax.baseTax)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-muted">{t.vault.receipt.cessLabel}</span>
                <span className="font-mono tabular-nums text-on-surface">
                  {formatINR(tax.sanitationCess)}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-on-surface-muted">{t.vault.receipt.penaltyLabel}</span>
                <span className="font-mono tabular-nums text-on-surface">
                  {formatINR(tax.latePenalty)}
                </span>
              </div>
              <div className="pt-2 border-t border-border-hairline flex justify-between items-baseline gap-2">
                <span className="font-label text-label-lg text-on-surface indic-safe">
                  {isPaid ? t.vault.receipt.totalSettledLabel : t.vault.receipt.totalPayableLabel}
                </span>
                <span className="font-mono text-mono-lg text-primary tabular-nums">
                  {formatINR(tax.totalDue)}
                </span>
              </div>
            </div>

            <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3">
                <svg
                  className="w-12 h-12 text-primary border border-border-hairline p-1 rounded-badge shrink-0"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-label="Verification QR"
                >
                  <rect x="2" y="2" width="10" height="10" stroke="currentColor" strokeWidth="2" />
                  <rect x="24" y="2" width="10" height="10" stroke="currentColor" strokeWidth="2" />
                  <rect x="2" y="24" width="10" height="10" stroke="currentColor" strokeWidth="2" />
                  <rect x="16" y="16" width="6" height="6" fill="#855E1B" />
                  <rect x="24" y="24" width="8" height="8" fill="currentColor" />
                </svg>
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-on-surface-muted">
                    {t.vault.receipt.signedByLine1}
                    <br />
                    {t.vault.receipt.signedByLine2}
                  </span>
                  {isPaid && (
                    <span className="font-mono text-[10px] text-gold-light mt-0.5 indic-safe">
                      {t.vault.receipt.auditStamp}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 no-print">
                <button
                  type="button"
                  onClick={handleDownloadVoucher}
                  className="px-3.5 py-2 rounded-sm bg-primary text-on-primary hover:bg-primary-hover font-label text-label-sm transition-colors duration-150 whitespace-nowrap indic-safe"
                >
                  {t.vault.receipt.downloadBtn}
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2 rounded-sm border border-border-hairline text-on-surface hover:bg-surface-recessed font-label text-label-sm transition-colors duration-150 whitespace-nowrap indic-safe"
                >
                  {t.vault.receipt.printBtn}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 1.8-Second Bright Frosted-White Official Seal Verification Overlay */}
      <AnimatePresence>
        {verifying && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={t.vault.overlay.title}
            className="fixed inset-0 z-50 bg-white/85 backdrop-blur-md flex items-center justify-center p-4 no-print"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative w-full max-w-md bg-surface text-on-surface border-2 border-primary rounded-md p-2 shadow-[0_24px_60px_-16px_rgba(17,24,21,0.16)] overflow-hidden"
            >
              <div className="relative border border-gold-dark/70 rounded-sm p-6 overflow-hidden">
                {/* Sweeping Metallic Gold Horizontal Laser Scan Beam */}
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: ['0%', '96%', '0%'] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-dark to-transparent shadow-[0_0_12px_rgba(184,140,50,0.85)]"
                />

                <div className="flex flex-col items-center text-center gap-4 mb-6 relative z-10">
                  <div className="w-16 h-16 rounded-full border-2 border-gold-dark bg-success-tint flex items-center justify-center">
                    <OfficialMedallionSeal className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
                      {t.vault.overlay.eyebrow}
                    </span>
                    <h3 className="font-headline text-headline-md text-on-surface indic-safe">
                      {t.vault.overlay.title}
                    </h3>
                    <p className="font-mono text-mono-sm text-primary mt-1 tabular-nums">
                      {activeProperty.id} · {formatINR(tax.totalDue)}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-col gap-3 border-t border-border-hairline pt-5 relative z-10">
                  {t.vault.overlay.steps.map((stepText, idx) => {
                    const done = verifyStep > idx;
                    return (
                      <li key={stepText} className="flex items-center gap-3 text-body-sm">
                        <span
                          className={`w-5 h-5 rounded-badge border flex items-center justify-center shrink-0 transition-colors duration-200 ${
                            done
                              ? 'bg-primary border-primary text-on-primary'
                              : 'bg-surface-recessed border-border-strong text-on-surface-muted'
                          }`}
                        >
                          {done ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <span className="text-[10px]">{idx + 1}</span>
                          )}
                        </span>
                        <span className={done ? 'text-on-surface font-medium' : 'text-on-surface-muted'}>
                          {stepText}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
