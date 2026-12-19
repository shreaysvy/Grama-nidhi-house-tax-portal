import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { calculatePropertyTax, formatINR, useProperties } from '../context/PropertyContext';
import { handleSheenMouseMove } from '../utils/sheenSpotlight';
import { AnimatedCounter } from '../components/AnimatedCounter';
import {
  AuditScaleIcon,
  OfficialMedallionSeal,
  ParcelGridIcon,
  ProtocolCompassIcon,
  SettlementPulseIcon,
} from '../components/CivicIcons';

interface CitizenPortalProps {
  onProceedToVault: (propertyId: string) => void;
}

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.055 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export const CitizenPortal: React.FC<CitizenPortalProps> = ({ onProceedToVault }) => {
  const { t } = useLanguage();
  const { properties, activeProperty, setActivePropertyId, lookupProperty } = useProperties();

  const [query, setQuery] = useState(activeProperty.id);
  const [notFoundTerm, setNotFoundTerm] = useState<string | null>(null);
  const [households, setHouseholds] = useState(1500);
  const inspectorRef = useRef<HTMLElement | null>(null);

  const tax = calculatePropertyTax(
    activeProperty.areaSqFt,
    activeProperty.category,
    activeProperty.monthsOverdue
  );
  const isPaid = activeProperty.status === 'PAID';
  const isOverdue = activeProperty.status === 'OVERDUE';

  const scrollToInspector = () => {
    inspectorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLookupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const match = lookupProperty(query);
    if (!match) {
      setNotFoundTerm(query.trim() || '—');
      return;
    }
    setNotFoundTerm(null);
    setActivePropertyId(match.id);
    window.setTimeout(scrollToInspector, 80);
  };

  const handleQuickDemo = (id: string) => {
    setQuery(id);
    setNotFoundTerm(null);
    setActivePropertyId(id);
  };

  const getChipStyle = (id: string) => {
    const rec = properties.find((p) => p.id === id);
    const st = rec?.status ?? 'PENDING';
    if (st === 'PAID') return 'bg-success-tint text-success border-success/40 hover:border-success';
    if (st === 'OVERDUE') return 'bg-danger-tint text-danger border-danger/40 hover:border-danger';
    return 'bg-warning-tint text-warning border-warning/40 hover:border-warning';
  };

  const getChipLabel = (id: string) => {
    const rec = properties.find((p) => p.id === id);
    if (!rec) return id;
    return `${t.enums.status[rec.status]}: ${rec.id}`;
  };

  const protocolIcons = [
    ParcelGridIcon,
    AuditScaleIcon,
    SettlementPulseIcon,
    OfficialMedallionSeal,
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="pb-24 md:pb-12"
    >
      {/* 01. Asymmetric 7/5 Editorial Hero */}
      <section className="relative editorial-grid-bg border-b border-border-hairline overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 lg:py-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 7 Columns */}
            <motion.div variants={staggerItem} className="lg:col-span-7 flex flex-col gap-6">
              <p className="font-eyebrow text-eyebrow uppercase text-gold-light indic-safe">
                {t.portal.eyebrow}
              </p>

              <h1 className="font-display text-display-lg text-on-surface text-balance indic-safe">
                {t.portal.heroTitle}
              </h1>

              <p className="font-body text-body-md text-on-surface-muted max-w-prose text-pretty">
                {t.portal.heroSubtext}
              </p>

              {/* Pure White Lookup Console */}
              <div
                onMouseMove={handleSheenMouseMove}
                className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-gold-dark rounded-md p-6 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col gap-4"
              >
                <form
                  onSubmit={handleLookupSubmit}
                  className="relative z-10 flex flex-col sm:flex-row items-stretch sm:items-end gap-3"
                >
                  <label className="flex-1 flex flex-col gap-1.5">
                    <span className="font-label text-label-sm text-on-surface indic-safe">
                      {t.portal.lookupLabel}
                    </span>
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => {
                        setQuery(e.target.value);
                        if (notFoundTerm) setNotFoundTerm(null);
                      }}
                      placeholder={t.portal.lookupPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-sm bg-surface-recessed border border-border-hairline text-on-surface font-mono text-mono-md placeholder:text-tertiary-ink focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
                    />
                  </label>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-sm bg-primary text-on-primary border border-primary hover:bg-primary-hover hover:border-gold-light transition-colors duration-150 shrink-0 whitespace-nowrap indic-safe"
                  >
                    <span className="font-label text-label-lg">{t.portal.lookupCta}</span>
                  </button>
                </form>

                {notFoundTerm && (
                  <div
                    role="alert"
                    className="relative z-10 px-3.5 py-2.5 rounded-sm bg-danger-tint border border-danger/40 text-danger font-body text-body-sm"
                  >
                    <span className="font-semibold">
                      {t.portal.notFoundPrefix} “{notFoundTerm}”.
                    </span>{' '}
                    {t.portal.notFoundHint}
                  </div>
                )}

                <div className="relative z-10 flex flex-wrap items-center gap-2 pt-1">
                  <span className="font-label text-label-sm text-on-surface-muted mr-1 indic-safe">
                    {t.portal.quickDemoLabel}
                  </span>
                  {['SJC-2026-004', 'SJC-2026-002', 'SJC-2026-001'].map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleQuickDemo(id)}
                      className={`px-2.5 py-1 rounded-badge border font-mono text-mono-sm transition-colors duration-150 indic-safe ${getChipStyle(
                        id
                      )}`}
                    >
                      {getChipLabel(id)}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right 5 Columns: Pure White Official Digital e-Khata Property Bond Certificate */}
            <motion.div variants={staggerItem} className="lg:col-span-5">
              <article
                onMouseMove={handleSheenMouseMove}
                className="sheen-card relative bg-surface text-on-surface border border-border-strong rounded-md shadow-[0_16px_40px_-14px_rgba(17,24,21,0.10)] overflow-hidden"
              >
                {/* Sharp 3px Deep Cypress + Metallic Gold Top Accent Rule */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full bg-gradient-to-r from-primary via-gold-dark to-primary"
                />

                {/* Double Hairline Certificate Frame */}
                <div className="p-3">
                  <div className="relative border border-border-strong/75 rounded-sm p-5 sm:p-6 flex flex-col gap-5 overflow-hidden">
                    {/* Subtle 4%-Opacity Official Medallion Watermark */}
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-5 top-1/2 -translate-y-1/2 w-44 h-44 text-primary/[0.04]"
                      viewBox="0 0 100 100"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <circle cx="50" cy="50" r="44" />
                      <circle cx="50" cy="50" r="35" strokeDasharray="3 3" />
                      <path d="M50 16l8 16 18 2-13 12 3 18-16-8-16 8 3-18-13-12 18-2z" />
                    </svg>

                    {/* Metallic Gold Corner Hairline Ticks */}
                    <span aria-hidden="true" className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-gold-dark/70" />
                    <span aria-hidden="true" className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-gold-dark/70" />
                    <span aria-hidden="true" className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-gold-dark/70" />
                    <span aria-hidden="true" className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-gold-dark/70" />

                    <header className="relative z-10 flex items-start justify-between gap-4 border-b border-border-hairline pb-4">
                      <div>
                        <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
                          {t.portal.bondEyebrow}
                        </span>
                        <h2 className="font-mono text-mono-lg text-on-surface tabular-nums">
                          {activeProperty.id}
                        </h2>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-badge bg-gold-wash border border-gold-dark/45 text-gold-light shrink-0">
                        <OfficialMedallionSeal className="w-4 h-4 text-primary" />
                        <span className="font-label text-label-sm whitespace-nowrap indic-safe">
                          {t.portal.verifiedSeal}
                        </span>
                      </div>
                    </header>

                    <dl className="relative z-10 grid grid-cols-2 gap-4">
                      <div>
                        <dt className="font-label text-label-sm text-on-surface-muted indic-safe">
                          {t.portal.ownerLabel}
                        </dt>
                        <dd className="font-body text-body-md font-semibold text-on-surface mt-0.5">
                          {activeProperty.ownerName}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-label text-label-sm text-on-surface-muted indic-safe">
                          {t.portal.jurisdictionLabel}
                        </dt>
                        <dd className="font-body text-body-sm text-on-surface mt-0.5">
                          {t.enums.wards[activeProperty.wardKey]}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-label text-label-sm text-on-surface-muted indic-safe">
                          {t.portal.assessmentClassLabel}
                        </dt>
                        <dd className="font-mono text-mono-sm text-on-surface tabular-nums mt-0.5">
                          {activeProperty.areaSqFt.toLocaleString('en-IN')} {t.portal.inspector.sqFtUnit} (
                          {t.enums.category[activeProperty.category]})
                        </dd>
                      </div>
                      <div>
                        <dt className="font-label text-label-sm text-on-surface-muted indic-safe">
                          {t.portal.ledgerStatusLabel}
                        </dt>
                        <dd
                          className={`font-label text-label-sm mt-0.5 indic-safe ${
                            isPaid
                              ? 'text-success'
                              : isOverdue
                              ? 'text-danger'
                              : 'text-warning'
                          }`}
                        >
                          {isOverdue
                            ? `${t.enums.status.OVERDUE} — ${activeProperty.monthsOverdue} ${t.portal.monthsOverdueSuffix}`
                            : t.enums.status[activeProperty.status]}
                        </dd>
                      </div>
                    </dl>

                    <div className="relative z-10 pt-4 border-t border-border-hairline flex items-end justify-between gap-4">
                      <div>
                        <span className="font-label text-label-sm text-on-surface-muted block indic-safe">
                          {t.portal.totalPayableLabel}
                        </span>
                        <p className="font-mono text-mono-lg text-primary tabular-nums mt-1">
                          {isPaid ? '₹0' : formatINR(tax.totalDue)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={scrollToInspector}
                        className="px-4 py-2 rounded-sm bg-primary text-on-primary border border-primary hover:bg-primary-hover hover:border-gold-dark font-label text-label-lg transition-colors duration-150 whitespace-nowrap indic-safe"
                      >
                        {t.portal.openInspectorCta}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 02. Dynamic Citizen Property Assessment & Dues Inspector */}
      <section
        ref={inspectorRef}
        id="dues-inspector"
        className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 border-b border-border-hairline flex flex-col gap-8"
      >
        {/* Pure White Property Header */}
        <motion.div
          variants={staggerItem}
          onMouseMove={handleSheenMouseMove}
          className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-gold-dark rounded-md p-6 sm:p-7 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)]"
        >
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-border-hairline">
            <div>
              <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
                {t.portal.inspector.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface">
                {activeProperty.ownerName}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-mono-sm text-on-surface-muted mr-2 indic-safe">
                {t.portal.inspector.fyTag}
              </span>
              <span className="px-2.5 py-0.5 rounded-badge bg-gold-wash text-gold-light border border-gold-light/40 font-label text-label-sm indic-safe">
                {t.enums.category[activeProperty.category]}
              </span>
              {isPaid ? (
                <span className="px-2.5 py-0.5 rounded-badge bg-success-tint text-success border border-success font-label text-label-sm indic-safe">
                  {t.enums.status.PAID}
                </span>
              ) : isOverdue ? (
                <span className="px-2.5 py-0.5 rounded-badge bg-danger-tint text-danger border border-danger font-label text-label-sm indic-safe">
                  {t.enums.status.OVERDUE} ({activeProperty.monthsOverdue}{' '}
                  {t.portal.monthsOverdueSuffix})
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-badge bg-warning-tint text-warning border border-warning font-label text-label-sm indic-safe">
                  {t.enums.status.PENDING}
                </span>
              )}
            </div>
          </div>

          <dl className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6">
            <div>
              <dt className="font-label text-label-sm text-on-surface-muted indic-safe">
                {t.portal.inspector.propertyIdLabel}
              </dt>
              <dd className="font-mono text-mono-md text-on-surface tabular-nums mt-1">
                {activeProperty.id}
              </dd>
            </div>
            <div>
              <dt className="font-label text-label-sm text-on-surface-muted indic-safe">
                {t.portal.inspector.wardLabel}
              </dt>
              <dd className="font-body text-body-md text-on-surface mt-1">
                {t.enums.wards[activeProperty.wardKey]}
              </dd>
            </div>
            <div>
              <dt className="font-label text-label-sm text-on-surface-muted indic-safe">
                {t.portal.inspector.areaLabel}
              </dt>
              <dd className="font-mono text-mono-md text-on-surface tabular-nums mt-1">
                {activeProperty.areaSqFt.toLocaleString('en-IN')} {t.portal.inspector.sqFtUnit}
              </dd>
            </div>
            <div>
              <dt className="font-label text-label-sm text-on-surface-muted indic-safe">
                {t.portal.inspector.aadhaarLabel}
              </dt>
              <dd className="font-mono text-mono-md text-on-surface tabular-nums mt-1">
                XXXX-XXXX-{activeProperty.aadhaarLast4}
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* 8/4 Asymmetric Split: Tax Statement + History | Sticky Pure White Settlement Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 flex flex-col gap-8">
            {/* Automated Tax & Penalty Statement */}
            <motion.section
              variants={staggerItem}
              onMouseMove={handleSheenMouseMove}
              className="sheen-card bg-surface border border-border-hairline rounded-md p-6 sm:p-7 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)]"
            >
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-border-hairline pb-4 mb-5">
                <div>
                  <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
                    {t.portal.inspector.statementEyebrow}
                  </span>
                  <h3 className="font-body text-headline-md text-on-surface indic-safe">
                    {t.portal.inspector.statementTitle}
                  </h3>
                </div>
                <span className="font-mono text-mono-sm text-on-surface-muted indic-safe">
                  {t.portal.inspector.scheduleTag}
                </span>
              </div>

              <div className="relative z-10 divide-y divide-border-hairline">
                <div className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-body text-body-md font-medium text-on-surface">
                      {t.portal.inspector.baseTaxTitle}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      {t.portal.inspector.baseTaxDesc}
                    </p>
                  </div>
                  <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                    {formatINR(tax.baseTax)}
                  </span>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-body text-body-md font-medium text-on-surface">
                      {t.portal.inspector.cessTitle}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      {t.portal.inspector.cessDesc}
                    </p>
                  </div>
                  <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                    {formatINR(tax.sanitationCess)}
                  </span>
                </div>

                <div className="py-4 flex items-center justify-between gap-4">
                  <div>
                    <p
                      className={`font-body text-body-md font-medium ${
                        tax.latePenalty > 0 ? 'text-danger' : 'text-on-surface'
                      }`}
                    >
                      {t.portal.inspector.penaltyTitle}
                    </p>
                    <p className="font-mono text-mono-sm text-on-surface-muted mt-0.5">
                      {activeProperty.monthsOverdue > 0
                        ? `${t.portal.inspector.penaltyFormulaPrefix} ${activeProperty.monthsOverdue} ${t.portal.inspector.penaltyFormulaMonths}`
                        : t.portal.inspector.penaltyZeroDesc}
                    </p>
                  </div>
                  <span
                    className={`font-mono text-mono-md tabular-nums shrink-0 ${
                      tax.latePenalty > 0 ? 'text-danger' : 'text-on-surface'
                    }`}
                  >
                    {formatINR(tax.latePenalty)}
                  </span>
                </div>

                <div className="pt-5 mt-2 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-body text-headline-md text-on-surface">
                      {isPaid
                        ? t.portal.inspector.grandTotalSettled
                        : t.portal.inspector.grandTotalPayable}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      {isPaid ? t.portal.inspector.settledHint : t.portal.inspector.deadlineHint}
                    </p>
                  </div>
                  <span className="font-mono text-mono-lg text-primary tabular-nums shrink-0">
                    {formatINR(tax.totalDue)}
                  </span>
                </div>
              </div>
            </motion.section>

            {/* Multi-Year Payment History */}
            <motion.section
              variants={staggerItem}
              className="bg-surface border border-border-hairline rounded-md overflow-hidden shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)]"
            >
              <div className="px-6 sm:px-7 py-5 border-b border-border-hairline flex items-center justify-between gap-3">
                <h3 className="font-body text-headline-md text-on-surface indic-safe">
                  {t.portal.inspector.historyTitle}
                </h3>
                <span className="font-label text-label-sm text-on-surface-muted">
                  {activeProperty.paymentHistory.length} {t.portal.inspector.historyCountLabel}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-recessed border-b border-border-hairline">
                      <th scope="col" className="px-5 py-3 text-on-surface-muted font-label text-label-sm uppercase tracking-wider indic-safe">
                        {t.portal.inspector.colFiscalYear}
                      </th>
                      <th scope="col" className="px-5 py-3 text-on-surface-muted font-label text-label-sm uppercase tracking-wider indic-safe">
                        {t.portal.inspector.colReceiptHash}
                      </th>
                      <th scope="col" className="px-5 py-3 text-on-surface-muted font-label text-label-sm uppercase tracking-wider indic-safe">
                        {t.portal.inspector.colSettledOn}
                      </th>
                      <th scope="col" className="px-5 py-3 text-on-surface-muted font-label text-label-sm uppercase tracking-wider indic-safe">
                        {t.portal.inspector.colMethod}
                      </th>
                      <th scope="col" className="px-5 py-3 text-on-surface-muted font-label text-label-sm uppercase tracking-wider indic-safe">
                        {t.portal.inspector.colStatus}
                      </th>
                      <th scope="col" className="px-5 py-3 text-right text-on-surface-muted font-label text-label-sm uppercase tracking-wider indic-safe">
                        {t.portal.inspector.colAmount}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-hairline">
                    {activeProperty.paymentHistory.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-8 text-center font-body text-body-sm text-on-surface-muted"
                        >
                          {t.portal.inspector.historyEmpty}
                        </td>
                      </tr>
                    ) : (
                      activeProperty.paymentHistory.map((item) => (
                        <tr
                          key={`${item.fiscalYear}-${item.transactionHash}`}
                          className="hover:bg-surface-recessed transition-colors duration-150"
                        >
                          <td className="px-5 py-3.5 font-body text-body-sm text-on-surface whitespace-nowrap">
                            {item.fiscalYear}
                          </td>
                          <td className="px-5 py-3.5 font-mono text-mono-sm text-on-surface-muted tabular-nums whitespace-nowrap">
                            {item.transactionHash}
                          </td>
                          <td className="px-5 py-3.5 font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                            {item.paidAt}
                          </td>
                          <td className="px-5 py-3.5 font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                            {t.enums.methods[item.method]}
                          </td>
                          <td className="px-5 py-3.5 whitespace-nowrap">
                            <span className="px-2 py-0.5 rounded-badge bg-success-tint text-success border border-success font-label text-label-sm indic-safe">
                              {t.enums.status.PAID}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-right font-mono text-mono-md text-on-surface tabular-nums whitespace-nowrap">
                            {formatINR(item.amount)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </motion.section>
          </div>

          {/* Sticky Pure White Official Settlement Summary Card */}
          <motion.aside variants={staggerItem} className="lg:col-span-4 lg:sticky lg:top-24">
            <article
              onMouseMove={handleSheenMouseMove}
              className="sheen-card bg-surface text-on-surface border border-border-strong rounded-md shadow-[0_16px_40px_-14px_rgba(17,24,21,0.10)] overflow-hidden flex flex-col"
            >
              <div
                aria-hidden="true"
                className="h-[3px] w-full bg-gradient-to-r from-primary via-gold-dark to-primary"
              />
              <header className="relative z-10 bg-surface-recessed border-b border-border-hairline px-6 py-5">
                <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
                  {t.portal.inspector.settlementEyebrow}
                </span>
                <h3 className="font-body text-headline-md text-on-surface indic-safe">
                  {t.portal.inspector.settlementTitle}
                </h3>
                <p className="font-mono text-mono-sm text-on-surface-muted mt-1">
                  {t.portal.inspector.settlementPropertyPrefix} {activeProperty.id}
                </p>
              </header>

              <div className="relative z-10 p-6 flex flex-col gap-5">
                <dl className="flex flex-col gap-3 text-body-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-on-surface-muted">{t.vault.receipt.baseTaxLabel}</dt>
                    <dd className="font-mono text-on-surface tabular-nums">{formatINR(tax.baseTax)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-on-surface-muted">{t.vault.receipt.cessLabel}</dt>
                    <dd className="font-mono text-on-surface tabular-nums">
                      {formatINR(tax.sanitationCess)}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-on-surface-muted">{t.vault.receipt.penaltyLabel}</dt>
                    <dd
                      className={`font-mono tabular-nums ${
                        tax.latePenalty > 0 ? 'text-danger' : 'text-on-surface'
                      }`}
                    >
                      {formatINR(tax.latePenalty)}
                    </dd>
                  </div>
                  <div className="pt-3 mt-1 border-t border-border-hairline flex items-baseline justify-between gap-2">
                    <dt className="font-label text-label-lg text-on-surface indic-safe">
                      {isPaid
                        ? t.portal.inspector.netBalanceLabel
                        : t.portal.inspector.netPayableLabel}
                    </dt>
                    <dd className="font-mono text-mono-lg text-primary tabular-nums">
                      {isPaid ? '₹0' : formatINR(tax.totalDue)}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => onProceedToVault(activeProperty.id)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-sm bg-primary text-on-primary border border-primary hover:bg-primary-hover hover:border-gold-dark font-label text-label-lg transition-colors duration-150 indic-safe"
                >
                  <span>
                    {isPaid
                      ? t.portal.inspector.viewReceiptCta
                      : t.portal.inspector.proceedToVaultCta}
                  </span>
                </button>

                <p className="font-body text-body-sm text-tertiary-ink text-center">
                  {t.portal.inspector.zeroFeeNote}
                </p>
              </div>
            </article>
          </motion.aside>
        </div>
      </section>

      {/* 03. Four-Stage Digital Protocol */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 border-b border-border-hairline">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-2 indic-safe">
              {t.portal.protocol.eyebrow}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface indic-safe">
              {t.portal.protocol.title}
            </h2>
          </div>
          <p className="font-body text-body-sm text-on-surface-muted max-w-md">
            {t.portal.protocol.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {t.portal.protocol.steps.map((step, idx) => {
            const StepIcon = protocolIcons[idx] ?? ProtocolCompassIcon;
            return (
              <motion.article
                key={step.num}
                variants={staggerItem}
                onMouseMove={handleSheenMouseMove}
                className="sheen-card bg-surface border border-border-hairline rounded-md p-6 flex flex-col gap-3 h-full"
              >
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-mono-md text-gold-light font-semibold">
                    {step.num}
                  </span>
                  <StepIcon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="relative z-10 font-body text-headline-md text-on-surface indic-safe">
                  {step.title}
                </h3>
                <p className="relative z-10 font-body text-body-sm text-on-surface-muted">
                  {step.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* 04. Legacy Paper Registers vs. Grama Nidhi Digital Workflow */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14 border-b border-border-hairline">
        <div className="mb-8">
          <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-2 indic-safe">
            {t.portal.comparison.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface indic-safe">
            {t.portal.comparison.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <motion.article
            variants={staggerItem}
            className="bg-surface-recessed border border-border-hairline rounded-md p-7 flex flex-col gap-4 h-full"
          >
            <div className="flex items-center justify-between border-b border-border-hairline pb-3 gap-2">
              <h3 className="font-body text-headline-md text-on-surface indic-safe">
                {t.portal.comparison.legacyTitle}
              </h3>
              <span className="px-2 py-0.5 rounded-badge bg-danger-tint text-danger border border-danger/40 font-label text-label-sm whitespace-nowrap indic-safe">
                {t.portal.comparison.legacyBadge}
              </span>
            </div>
            <ul className="flex flex-col gap-3 text-body-md text-on-surface-muted">
              {t.portal.comparison.legacyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="font-mono text-danger mt-0.5">×</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.article>

          <motion.article
            variants={staggerItem}
            onMouseMove={handleSheenMouseMove}
            className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-primary rounded-md p-7 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col gap-4 h-full"
          >
            <div className="relative z-10 flex items-center justify-between border-b border-border-hairline pb-3 gap-2">
              <h3 className="font-body text-headline-md text-primary indic-safe">
                {t.portal.comparison.digitalTitle}
              </h3>
              <span className="px-2 py-0.5 rounded-badge bg-success-tint text-success border border-success font-label text-label-sm whitespace-nowrap indic-safe">
                {t.portal.comparison.digitalBadge}
              </span>
            </div>
            <ul className="relative z-10 flex flex-col gap-3 text-body-md text-on-surface">
              {t.portal.comparison.digitalPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <span className="font-mono text-primary mt-0.5">✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </section>

      {/* 05. Pure White Household Wage-Savings Estimator (500–5,000 households) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-14">
        <motion.article
          variants={staggerItem}
          onMouseMove={handleSheenMouseMove}
          className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-gold-dark rounded-md p-7 sm:p-8 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)]"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-eyebrow text-eyebrow uppercase text-gold-light indic-safe">
                {t.portal.estimator.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface indic-safe">
                {t.portal.estimator.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-muted max-w-prose">
                {t.portal.estimator.subtitle}
              </p>

              <div className="pt-2">
                <div className="flex items-center justify-between mb-2 gap-3">
                  <label
                    htmlFor="wage-slider"
                    className="font-label text-label-sm text-on-surface indic-safe"
                  >
                    {t.portal.estimator.sliderLabel}
                  </label>
                  <span className="font-mono text-mono-md text-primary tabular-nums whitespace-nowrap">
                    {households.toLocaleString('en-IN')} {t.portal.estimator.householdsUnit}
                  </span>
                </div>
                <input
                  id="wage-slider"
                  type="range"
                  min={500}
                  max={5000}
                  step={100}
                  value={households}
                  onChange={(e) => setHouseholds(Number(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between font-mono text-mono-sm text-on-surface-muted mt-1">
                  <span>500</span>
                  <span>2,500</span>
                  <span>5,000</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gold-wash border border-gold-light/35 rounded-md p-6 flex flex-col gap-4">
              <div>
                <span className="font-label text-label-sm text-gold-light uppercase indic-safe">
                  {t.portal.estimator.projectedLabel}
                </span>
                <p className="font-mono text-mono-lg text-primary tabular-nums mt-1">
                  <AnimatedCounter value={households * 650} formatter={(v) => formatINR(v)} />{' '}
                  <span className="text-mono-sm text-on-surface-muted">
                    {t.portal.estimator.perYearSuffix}
                  </span>
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-gold-light/25">
                <div>
                  <span className="font-label text-label-sm text-on-surface-muted block indic-safe">
                    {t.portal.estimator.perHouseholdLabel}
                  </span>
                  <span className="font-mono text-mono-md text-on-surface tabular-nums">
                    {t.portal.estimator.perHouseholdValue}
                  </span>
                </div>
                <div>
                  <span className="font-label text-label-sm text-on-surface-muted block indic-safe">
                    {t.portal.estimator.hoursReclaimedLabel}
                  </span>
                  <span className="font-mono text-mono-md text-on-surface tabular-nums">
                    <AnimatedCounter value={households * 4} /> {t.portal.estimator.hoursUnit}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </section>
    </motion.div>
  );
};
