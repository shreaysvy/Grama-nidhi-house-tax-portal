import React from 'react';
import { motion } from 'framer-motion';
import { Language, WorkspaceId } from '../types';
import { useLanguage } from '../context/LanguageContext';
import {
  AuditScaleIcon,
  CivicGlobeIcon,
  ParcelGridIcon,
  SettlementPulseIcon,
  SovereignPillarCrest,
} from './CivicIcons';

interface NavbarAndRailProps {
  activeWorkspace: WorkspaceId;
  onSelectWorkspace: (ws: WorkspaceId) => void;
  beamKey: number;
}

export const WORKSPACE_ORDER: WorkspaceId[] = ['portal', 'vault', 'admin', 'impact'];

export const NavbarAndRail: React.FC<NavbarAndRailProps> = ({
  activeWorkspace,
  onSelectWorkspace,
  beamKey,
}) => {
  const { lang, setLang, t } = useLanguage();

  const navItems: {
    id: WorkspaceId;
    num: string;
    label: string;
    railLabel: string;
    Icon: React.FC<{ className?: string }>;
  }[] = [
    {
      id: 'portal',
      num: '01',
      label: t.nav.portal,
      railLabel: t.nav.railLabels.portal,
      Icon: ParcelGridIcon,
    },
    {
      id: 'vault',
      num: '02',
      label: t.nav.vault,
      railLabel: t.nav.railLabels.vault,
      Icon: SettlementPulseIcon,
    },
    {
      id: 'admin',
      num: '03',
      label: t.nav.admin,
      railLabel: t.nav.railLabels.admin,
      Icon: AuditScaleIcon,
    },
    {
      id: 'impact',
      num: '04',
      label: t.nav.impact,
      railLabel: t.nav.railLabels.impact,
      Icon: CivicGlobeIcon,
    },
  ];

  const langOptions: { code: Language; label: string; fontFamily?: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'kn', label: 'ಕನ್ನಡ', fontFamily: "'Noto Sans Kannada', sans-serif" },
    { code: 'hi', label: 'हिंदी', fontFamily: "'Noto Sans Devanagari', sans-serif" },
  ];

  return (
    <>
      {/* Sticky Pure Translucent White Institutional Navbar */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-border-hairline no-print">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-6">
          {/* Brand Crest */}
          <button
            type="button"
            onClick={() => onSelectWorkspace('portal')}
            className="flex items-center gap-3 shrink-0 text-left rounded-sm"
          >
            <SovereignPillarCrest className="w-7 h-7 text-primary shrink-0" />
            <div className="flex flex-col leading-tight">
              <span className="font-mono text-mono-sm font-semibold tracking-wider text-on-surface whitespace-nowrap indic-safe">
                {t.brand.title} <span className="text-gold-light">//</span>{' '}
                <span className="hidden xl:inline font-normal text-on-surface-muted text-[11px]">
                  {t.brand.subtitle}
                </span>
              </span>
            </div>
          </button>

          {/* Primary Navigation with Gliding Framer Motion Deep Cypress + Metallic Gold Underline */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 h-full">
            {navItems.map((item) => {
              const isActive = activeWorkspace === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectWorkspace(item.id)}
                  className={`relative h-full inline-flex items-center font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 indic-safe ${
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeTabUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-gold-dark to-primary"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Trilingual Switcher & Cloud Sync Badge */}
          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center bg-surface-recessed border border-border-hairline rounded-sm p-0.5"
            >
              {langOptions.map((opt) => {
                const isSelected = lang === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLang(opt.code)}
                    style={opt.fontFamily ? { fontFamily: opt.fontFamily, letterSpacing: 0 } : undefined}
                    className={`px-2 sm:px-2.5 py-1 rounded-badge font-label text-label-sm transition-colors duration-150 whitespace-nowrap ${
                      isSelected
                        ? 'bg-surface text-on-surface border border-border-strong shadow-xs'
                        : 'text-on-surface-muted hover:text-on-surface border border-transparent'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:inline-flex items-center gap-2 px-2.5 py-1 rounded-badge bg-success-tint border border-success/25 text-success whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
              <span className="font-mono text-mono-sm indic-safe">{t.brand.cloudSynced}</span>
            </div>
          </div>
        </div>

        {/* Crisp Metallic Gold (#B88C32) Laser Wipe Beam on Workspace Switch */}
        <div className="relative h-[2px] w-full overflow-hidden pointer-events-none">
          <motion.div
            key={beamKey}
            initial={{ x: '-100%', opacity: 0.95 }}
            animate={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-gold-dark to-transparent"
          />
        </div>
      </header>

      {/* Desktop Right-Edge Vertical Index Rail (01–04) */}
      <aside
        aria-label="Workspace index rail"
        className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col items-end gap-3 bg-white/92 backdrop-blur-md border border-border-hairline rounded-sm px-2.5 py-3 shadow-[0_8px_24px_-12px_rgba(17,24,21,0.08)] no-print"
      >
        {navItems.map((item) => {
          const isActive = activeWorkspace === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectWorkspace(item.id)}
              title={`${item.num} · ${item.railLabel}`}
              className={`group relative flex items-center gap-2 pr-2.5 py-0.5 font-mono text-mono-sm transition-colors duration-150 ${
                isActive ? 'text-primary font-semibold' : 'text-on-surface-muted hover:text-on-surface'
              }`}
            >
              <span className="hidden 2xl:inline font-label text-[11px] opacity-0 group-hover:opacity-100 transition-opacity indic-safe">
                {item.railLabel}
              </span>
              <span>{item.num}</span>
              {isActive && (
                <motion.span
                  layoutId="activeRailBar"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary to-gold-dark"
                />
              )}
            </button>
          );
        })}
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-border-hairline px-2 py-1.5 grid grid-cols-4 gap-1 no-print"
      >
        {navItems.map((item) => {
          const isActive = activeWorkspace === item.id;
          const IconComp = item.Icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectWorkspace(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-sm transition-colors duration-150 ${
                isActive
                  ? 'bg-success-tint text-primary border border-primary/25'
                  : 'text-on-surface-muted hover:text-on-surface border border-transparent'
              }`}
            >
              <IconComp className="w-4 h-4 shrink-0" />
              <span className="font-label text-[10px] leading-tight truncate max-w-full indic-safe">
                {item.railLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
