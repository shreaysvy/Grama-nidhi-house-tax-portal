import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PropertyStatus } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { calculatePropertyTax, formatINR, useProperties } from '../context/PropertyContext';
import { handleSheenMouseMove } from '../utils/sheenSpotlight';
import { AnimatedCounter } from '../components/AnimatedCounter';

interface AdminDashboardProps {
  onOpenRegisterModal: () => void;
  onInspectProperty: (id: string) => void;
  onOpenReceipt: (id: string) => void;
  onShowToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
}

type FilterStatus = 'ALL' | PropertyStatus;

const containerAnim = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.055 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const } },
};

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onOpenRegisterModal,
  onInspectProperty,
  onOpenReceipt,
  onShowToast,
}) => {
  const { t } = useLanguage();
  const { properties, dcbStats, dispatchNotice, resetDemoData } = useProperties();

  const [statusFilter, setStatusFilter] = useState<FilterStatus>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return properties.filter((prop) => {
      const matchStatus = statusFilter === 'ALL' || prop.status === statusFilter;
      const wardLocalized = t.enums.wards[prop.wardKey].toLowerCase();
      const matchQuery =
        !q ||
        prop.id.toLowerCase().includes(q) ||
        prop.ownerName.toLowerCase().includes(q) ||
        prop.wardDisplay.toLowerCase().includes(q) ||
        wardLocalized.includes(q);
      return matchStatus && matchQuery;
    });
  }, [properties, statusFilter, searchQuery, t.enums.wards]);

  const barData = useMemo(
    () =>
      dcbStats.wardBreakdown.map((w) => ({
        name: t.enums.wardShort[w.wardKey],
        collected: w.collected,
        pending: w.pending,
      })),
    [dcbStats.wardBreakdown, t.enums.wardShort]
  );

  const donutData = useMemo(
    () => [
      { name: t.enums.status.PAID, value: dcbStats.paidCount, color: '#0F3D31' },
      { name: t.enums.status.PENDING, value: dcbStats.pendingCount, color: '#9A5B06' },
      { name: t.enums.status.OVERDUE, value: dcbStats.overdueCount, color: '#9E2A2B' },
    ],
    [dcbStats.paidCount, dcbStats.pendingCount, dcbStats.overdueCount, t.enums.status]
  );

  const handleNotice = (id: string) => {
    dispatchNotice(id);
    onShowToast(`${t.toasts.noticeDispatchedPrefix} ${id}`, 'info');
  };

  const handleReset = () => {
    resetDemoData();
    onShowToast(t.toasts.demoReset, 'info');
  };

  const filterTabs: { key: FilterStatus; label: string }[] = [
    { key: 'ALL', label: `${t.admin.filterAll} (${properties.length})` },
    { key: 'PAID', label: `${t.enums.status.PAID} (${dcbStats.paidCount})` },
    { key: 'PENDING', label: `${t.enums.status.PENDING} (${dcbStats.pendingCount})` },
    { key: 'OVERDUE', label: `${t.enums.status.OVERDUE} (${dcbStats.overdueCount})` },
  ];

  return (
    <motion.div
      variants={containerAnim}
      initial="hidden"
      animate="show"
      className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-10 pb-24 md:pb-12 flex flex-col gap-8"
    >
      {/* Executive Governance Header */}
      <motion.section
        variants={cardAnim}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border-hairline pb-6"
      >
        <div>
          <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
            {t.admin.eyebrow}
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface indic-safe">
            {t.admin.title}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-sm bg-transparent text-on-surface border border-border-hairline hover:bg-surface-recessed font-label text-label-lg transition-colors duration-150 whitespace-nowrap indic-safe"
          >
            {t.admin.resetBtn}
          </button>
          <button
            type="button"
            onClick={onOpenRegisterModal}
            className="px-5 py-2.5 rounded-sm bg-primary text-on-primary border border-primary hover:bg-primary-hover hover:border-gold-light font-label text-label-lg transition-colors duration-150 whitespace-nowrap indic-safe"
          >
            {t.admin.registerBtn}
          </button>
        </div>
      </motion.section>

      {/* 4 Live-Synced Pure White KPI Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        <motion.article
          variants={cardAnim}
          onMouseMove={handleSheenMouseMove}
          className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-gold-dark rounded-md p-6 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col justify-between gap-3 h-full"
        >
          <span className="relative z-10 font-label text-label-sm text-on-surface-muted uppercase indic-safe">
            {t.admin.kpiDemandTitle}
          </span>
          <p className="relative z-10 font-mono text-mono-lg text-on-surface tabular-nums">
            <AnimatedCounter value={dcbStats.totalDemand} formatter={(v) => formatINR(v)} />
          </p>
          <span className="relative z-10 font-body text-body-sm text-on-surface-muted">
            {t.admin.kpiDemandSubPrefix} {dcbStats.totalProperties} {t.admin.kpiDemandSubSuffix}
          </span>
        </motion.article>

        <motion.article
          variants={cardAnim}
          onMouseMove={handleSheenMouseMove}
          className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-primary rounded-md p-6 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col justify-between gap-3 h-full"
        >
          <span className="relative z-10 font-label text-label-sm text-on-surface-muted uppercase indic-safe">
            {t.admin.kpiCollectedTitle}
          </span>
          <p className="relative z-10 font-mono text-mono-lg text-primary tabular-nums">
            <AnimatedCounter value={dcbStats.totalCollected} formatter={(v) => formatINR(v)} />
          </p>
          <div className="relative z-10 flex flex-col gap-1.5">
            <div className="w-full h-1.5 bg-surface-recessed rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, dcbStats.complianceRate)}%` }}
              />
            </div>
            <span className="font-body text-body-sm text-on-surface-muted">
              {dcbStats.paidCount}/{dcbStats.totalProperties} {t.admin.kpiCollectedSubSuffix}
            </span>
          </div>
        </motion.article>

        <motion.article
          variants={cardAnim}
          onMouseMove={handleSheenMouseMove}
          className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-danger rounded-md p-6 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col justify-between gap-3 h-full"
        >
          <span className="relative z-10 font-label text-label-sm text-on-surface-muted uppercase indic-safe">
            {t.admin.kpiPendingTitle}
          </span>
          <p className="relative z-10 font-mono text-mono-lg text-danger tabular-nums">
            <AnimatedCounter value={dcbStats.totalPending} formatter={(v) => formatINR(v)} />
          </p>
          <span className="relative z-10 font-mono text-mono-sm text-danger">
            {dcbStats.overdueCount} {t.admin.kpiOverdueSuffix}
          </span>
        </motion.article>

        <motion.article
          variants={cardAnim}
          onMouseMove={handleSheenMouseMove}
          className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-gold-dark rounded-md p-6 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col justify-between gap-3 h-full"
        >
          <span className="relative z-10 font-label text-label-sm text-on-surface-muted uppercase indic-safe">
            {t.admin.kpiComplianceTitle}
          </span>
          <p className="relative z-10 font-mono text-mono-lg text-on-surface tabular-nums">
            <AnimatedCounter
              value={dcbStats.complianceRate}
              decimals={1}
              formatter={(v) => `${v.toFixed(1)}%`}
            />
          </p>
          <span className="relative z-10 font-body text-body-sm text-success">
            {t.admin.kpiComplianceSub}
          </span>
        </motion.article>
      </section>

      {/* Two Pure White Recharts Cards (Fixed h-72 containers) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Ward-Wise Collected vs Pending Bar Chart */}
        <motion.article
          variants={cardAnim}
          className="lg:col-span-7 bg-surface border border-border-hairline rounded-md p-6 sm:p-7 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col gap-5 h-full"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-4">
            <div>
              <h2 className="font-body text-headline-md text-on-surface indic-safe">
                {t.admin.barChartTitle}
              </h2>
              <p className="font-body text-body-sm text-on-surface-muted">
                {t.admin.barChartSub}
              </p>
            </div>
            <div className="flex items-center gap-4 text-label-sm font-label">
              <span className="inline-flex items-center gap-1.5 text-on-surface">
                <span className="w-2.5 h-2.5 rounded-badge bg-primary" />
                {t.admin.legendCollected}
              </span>
              <span className="inline-flex items-center gap-1.5 text-on-surface">
                <span className="w-2.5 h-2.5 rounded-badge bg-danger" />
                {t.admin.legendPending}
              </span>
            </div>
          </div>

          <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 12, left: 4, bottom: 4 }} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E6E4" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: '#4B5550', fontSize: 12, fontFamily: 'IBM Plex Mono, monospace' }}
                  axisLine={{ stroke: '#E2E6E4' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#4B5550', fontSize: 12, fontFamily: 'IBM Plex Mono, monospace' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val) => `₹${val}`}
                />
                <Tooltip
                  cursor={{ fill: '#FAF6EC', opacity: 0.7 }}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #CBD2CE',
                    borderRadius: '4px',
                    fontFamily: 'IBM Plex Mono, monospace',
                    fontSize: '12px',
                    color: '#111815',
                  }}
                  formatter={(value: unknown, name: unknown) => [
                    formatINR(Number(value) || 0),
                    name === 'collected' ? t.admin.legendCollected : t.admin.legendPending,
                  ]}
                />
                <Bar dataKey="collected" fill="#0F3D31" radius={[2, 2, 0, 0]} maxBarSize={32} />
                <Bar dataKey="pending" fill="#9E2A2B" radius={[2, 2, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.article>

        {/* Paid / Pending / Overdue Donut Chart */}
        <motion.article
          variants={cardAnim}
          className="lg:col-span-5 bg-surface border border-border-hairline rounded-md p-6 sm:p-7 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col gap-5 h-full"
        >
          <div className="border-b border-border-hairline pb-4">
            <h2 className="font-body text-headline-md text-on-surface indic-safe">
              {t.admin.donutTitle}
            </h2>
            <p className="font-body text-body-sm text-on-surface-muted">
              {dcbStats.totalProperties} {t.admin.donutSubSuffix}
            </p>
          </div>

          <div className="w-full h-72 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="relative w-52 h-52 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={82}
                    paddingAngle={2}
                    stroke="#FFFFFF"
                    strokeWidth={2}
                  >
                    {donutData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD2CE',
                      borderRadius: '4px',
                      fontFamily: 'IBM Plex Mono, monospace',
                      fontSize: '12px',
                      color: '#111815',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-mono-md font-semibold text-on-surface tabular-nums">
                  {dcbStats.complianceRate.toFixed(1)}%
                </span>
                <span className="font-label text-[10px] text-on-surface-muted tracking-wider indic-safe">
                  {t.admin.donutCenterLabel}
                </span>
              </div>
            </div>

            <ul className="flex flex-col gap-3 text-body-sm min-w-[130px]">
              <li className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-on-surface">
                  <span className="w-2.5 h-2.5 rounded-badge bg-primary" />
                  {t.enums.status.PAID}
                </span>
                <span className="font-mono tabular-nums text-on-surface font-semibold">
                  {dcbStats.paidCount}
                </span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-on-surface">
                  <span className="w-2.5 h-2.5 rounded-badge bg-warning" />
                  {t.enums.status.PENDING}
                </span>
                <span className="font-mono tabular-nums text-on-surface font-semibold">
                  {dcbStats.pendingCount}
                </span>
              </li>
              <li className="flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-on-surface">
                  <span className="w-2.5 h-2.5 rounded-badge bg-danger" />
                  {t.enums.status.OVERDUE}
                </span>
                <span className="font-mono tabular-nums text-danger font-semibold">
                  {dcbStats.overdueCount}
                </span>
              </li>
            </ul>
          </div>
        </motion.article>
      </section>

      {/* Full-Width Searchable & Filterable Property Ledger */}
      <motion.section
        variants={cardAnim}
        className="bg-surface border border-border-hairline rounded-md overflow-hidden shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)]"
      >
        <div className="px-6 sm:px-7 py-5 border-b border-border-hairline flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-5 border-b lg:border-b-0 border-border-hairline pb-3 lg:pb-0 overflow-x-auto">
            {filterTabs.map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setStatusFilter(tab.key)}
                  className={`pb-1 border-b-2 font-label text-label-lg whitespace-nowrap transition-colors duration-150 indic-safe ${
                    active
                      ? 'border-primary text-primary'
                      : 'border-transparent text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.admin.searchPlaceholder}
            className="w-full lg:w-80 px-3.5 py-2 rounded-sm bg-surface-recessed border border-border-hairline text-body-sm text-on-surface placeholder:text-tertiary-ink focus:bg-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors duration-150"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-recessed border-b border-border-hairline">
                <th scope="col" className="px-5 py-3 font-label text-label-sm uppercase tracking-wider text-on-surface-muted indic-safe">
                  {t.admin.colPropertyId}
                </th>
                <th scope="col" className="px-5 py-3 font-label text-label-sm uppercase tracking-wider text-on-surface-muted indic-safe">
                  {t.admin.colOwner}
                </th>
                <th scope="col" className="px-5 py-3 font-label text-label-sm uppercase tracking-wider text-on-surface-muted indic-safe">
                  {t.admin.colWard}
                </th>
                <th scope="col" className="px-5 py-3 font-label text-label-sm uppercase tracking-wider text-on-surface-muted indic-safe">
                  {t.admin.colCategory}
                </th>
                <th scope="col" className="px-5 py-3 font-label text-label-sm uppercase tracking-wider text-on-surface-muted indic-safe">
                  {t.admin.colStatus}
                </th>
                <th scope="col" className="px-5 py-3 text-right font-label text-label-sm uppercase tracking-wider text-on-surface-muted indic-safe">
                  {t.admin.colPayable}
                </th>
                <th scope="col" className="px-5 py-3 text-right font-label text-label-sm uppercase tracking-wider text-on-surface-muted indic-safe">
                  {t.admin.colActions}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline">
              {filteredProperties.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center font-body text-body-sm text-on-surface-muted">
                    {t.admin.emptyTable}
                  </td>
                </tr>
              ) : (
                filteredProperties.map((prop) => {
                  const tax = calculatePropertyTax(prop.areaSqFt, prop.category, prop.monthsOverdue);
                  const isPaid = prop.status === 'PAID';
                  const isOverdue = prop.status === 'OVERDUE';

                  return (
                    <tr key={prop.id} className="hover:bg-surface-recessed transition-colors duration-150">
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onInspectProperty(prop.id)}
                          className="font-mono text-mono-md text-on-surface hover:text-primary underline-offset-2 hover:underline tabular-nums"
                        >
                          {prop.id}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-md text-on-surface whitespace-nowrap">
                        {prop.ownerName}
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {t.enums.wards[prop.wardKey]}
                      </td>
                      <td className="px-5 py-3.5 font-body text-body-sm text-on-surface-muted whitespace-nowrap">
                        {t.enums.category[prop.category]}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        {isPaid ? (
                          <span className="px-2 py-0.5 rounded-badge bg-success-tint text-success border border-success font-label text-label-sm indic-safe">
                            {t.enums.status.PAID}
                          </span>
                        ) : isOverdue ? (
                          <span className="px-2 py-0.5 rounded-badge bg-danger-tint text-danger border border-danger font-label text-label-sm indic-safe">
                            {t.admin.defaulterBadge}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-badge bg-warning-tint text-warning border border-warning font-label text-label-sm indic-safe">
                            {t.enums.status.PENDING}
                          </span>
                        )}
                      </td>
                      <td
                        className={`px-5 py-3.5 text-right font-mono text-mono-md tabular-nums whitespace-nowrap ${
                          isOverdue
                            ? 'text-danger'
                            : prop.status === 'PENDING'
                            ? 'text-warning'
                            : 'text-on-surface'
                        }`}
                      >
                        {formatINR(tax.totalDue)}
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        {isPaid ? (
                          <button
                            type="button"
                            onClick={() => onOpenReceipt(prop.id)}
                            className="px-3 py-1.5 rounded-sm border border-border-hairline text-primary hover:bg-surface-recessed font-label text-label-sm indic-safe"
                          >
                            {t.admin.receiptBtn}
                          </button>
                        ) : prop.noticeDispatched ? (
                          <span className="inline-block px-3 py-1.5 rounded-badge bg-gold-wash text-gold-light border border-gold-light/40 font-label text-label-sm indic-safe">
                            {t.admin.noticeDispatchedBadge}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleNotice(prop.id)}
                            className={`px-3 py-1.5 rounded-sm border font-label text-label-sm transition-colors duration-150 indic-safe ${
                              isOverdue
                                ? 'border-danger/50 text-danger hover:bg-danger-tint'
                                : 'border-border-hairline text-on-surface hover:bg-surface-recessed'
                            }`}
                          >
                            {t.admin.sendNoticeBtn}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </motion.section>
    </motion.div>
  );
};
