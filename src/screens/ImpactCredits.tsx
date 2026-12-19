import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { handleSheenMouseMove } from '../utils/sheenSpotlight';

const containerAnim = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.055 } },
};

const cardAnim = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const } },
};

const TEAM_MEMBERS = [
  { name: 'Shreyas Yaragunti', usn: '1SJ25IS087' },
  { name: 'Nikhil Kumar', usn: '1SJ25IS062' },
  { name: 'Sampath H M', usn: '1SJ25IS081' },
  { name: 'Puneeth B V', usn: '1SJ25IS076' },
];

export const ImpactCredits: React.FC = () => {
  const { t } = useLanguage();

  return (
    <motion.div
      variants={containerAnim}
      initial="hidden"
      animate="show"
      className="max-w-[1280px] w-full mx-auto px-4 sm:px-8 py-10 pb-24 md:pb-12 flex flex-col gap-12"
    >
      {/* 01. Empirical Policy Baseline Banner */}
      <motion.section
        variants={cardAnim}
        onMouseMove={handleSheenMouseMove}
        className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-gold-dark rounded-md p-7 sm:p-8 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)]"
      >
        <div className="relative z-10 mb-6">
          <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
            {t.impact.baselineEyebrow}
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface indic-safe">
            {t.impact.baselineTitle}
          </h1>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-border-hairline">
          <div>
            <p className="font-mono text-display-lg text-primary tabular-nums">1.1%</p>
            <p className="font-body text-body-md text-on-surface mt-1 font-medium">
              {t.impact.stat1Caption}
            </p>
            <span className="font-body text-body-sm text-on-surface-muted">
              {t.impact.stat1Source}
            </span>
          </div>
          <div>
            <p className="font-mono text-display-lg text-gold-light tabular-nums">15–20%</p>
            <p className="font-body text-body-md text-on-surface mt-1 font-medium">
              {t.impact.stat2Caption}
            </p>
            <span className="font-body text-body-sm text-on-surface-muted">
              {t.impact.stat2Source}
            </span>
          </div>
          <div>
            <p className="font-mono text-display-lg text-primary tabular-nums">548M+</p>
            <p className="font-body text-body-md text-on-surface mt-1 font-medium">
              {t.impact.stat3Caption}
            </p>
            <span className="font-body text-body-sm text-on-surface-muted">
              {t.impact.stat3Source}
            </span>
          </div>
        </div>
      </motion.section>

      {/* 02. Three-Pillar Feasibility Study */}
      <section className="flex flex-col gap-6">
        <div>
          <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
            {t.impact.feasibilityEyebrow}
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface indic-safe">
            {t.impact.feasibilityTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {t.impact.pillars.map((pillar) => (
            <motion.article
              key={pillar.eyebrow}
              variants={cardAnim}
              onMouseMove={handleSheenMouseMove}
              className="sheen-card bg-surface border border-border-hairline rounded-md p-6 flex flex-col gap-3 h-full"
            >
              <span className="relative z-10 font-eyebrow text-eyebrow uppercase text-primary indic-safe">
                {pillar.eyebrow}
              </span>
              <h3 className="relative z-10 font-body text-headline-md text-on-surface indic-safe">
                {pillar.title}
              </h3>
              <p className="relative z-10 font-body text-body-md text-on-surface-muted">
                {pillar.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 03. 4-Week Execution Roadmap & UN SDG Cards */}
      <section className="flex flex-col gap-10">
        <motion.div
          variants={cardAnim}
          className="bg-surface border border-border-hairline rounded-md p-7"
        >
          <div className="mb-6">
            <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-1 indic-safe">
              {t.impact.roadmapEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface indic-safe">
              {t.impact.roadmapTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.impact.weeks.map((wk, idx) => (
              <div
                key={wk.tag}
                className={`border-t-2 pt-4 ${
                  idx === 3 ? 'border-t-gold-light' : 'border-t-primary'
                }`}
              >
                <span className="font-mono text-mono-sm text-gold-light indic-safe">{wk.tag}</span>
                <h3 className="font-body text-headline-md text-on-surface mt-1 indic-safe">
                  {wk.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted mt-1">{wk.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* UN SDG 9, 11, 16 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {t.impact.sdgs.map((sdg) => (
            <motion.article
              key={sdg.code}
              variants={cardAnim}
              onMouseMove={handleSheenMouseMove}
              className="sheen-card bg-surface border border-border-hairline border-t-2 border-t-gold-dark rounded-md p-6 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.08)] flex flex-col gap-3 h-full"
            >
              <span className="relative z-10 font-mono text-mono-sm text-gold-light font-semibold">
                {sdg.code}
              </span>
              <h3 className="relative z-10 font-body text-headline-md text-on-surface indic-safe">
                {sdg.title}
              </h3>
              <p className="relative z-10 font-body text-body-sm text-on-surface-muted">
                {sdg.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* 04. Authoritative Pure White & Deep Cypress Academic Credits Banner */}
      <motion.section
        variants={cardAnim}
        onMouseMove={handleSheenMouseMove}
        className="sheen-card bg-surface text-on-surface border border-border-strong rounded-md shadow-[0_16px_40px_-14px_rgba(17,24,21,0.10)] overflow-hidden"
      >
        {/* Sharp 3px Deep Cypress + Metallic Gold Top Bar */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-primary via-gold-dark to-primary"
        />

        <div className="relative z-10 p-7 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-3 border-b lg:border-b-0 lg:border-r border-border-hairline pb-6 lg:pb-0 lg:pr-8">
            <span className="font-eyebrow text-eyebrow uppercase text-gold-light indic-safe">
              {t.impact.creditsEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              {t.impact.institutionName}
            </h2>
            <p className="font-body text-body-md text-on-surface-muted">
              {t.impact.departmentLine}
              <br />
              {t.impact.locationLine}
              <br />
              <span className="text-body-sm text-primary font-medium">
                {t.impact.affiliationLine}
              </span>
            </p>
            <div className="pt-1 flex flex-col gap-2">
              <span className="inline-block px-3 py-1 rounded-badge bg-gold-wash border border-gold-dark/45 font-mono text-mono-sm text-gold-light indic-safe">
                {t.impact.courseBadge}
              </span>
              <p className="font-body text-body-sm text-on-surface-muted">
                <span className="text-gold-light font-medium">{t.impact.projectTitleLabel}:</span>{' '}
                <span className="text-on-surface font-semibold">{t.impact.projectTitleValue}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-surface-recessed border border-border-hairline rounded-sm p-5">
              <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-3 indic-safe">
                {t.impact.teamHeading}
              </span>
              <ul className="flex flex-col gap-2.5 text-body-sm">
                {TEAM_MEMBERS.map((member, idx) => (
                  <li
                    key={member.usn}
                    className={`flex justify-between gap-4 ${
                      idx < TEAM_MEMBERS.length - 1 ? 'border-b border-border-hairline pb-2' : ''
                    }`}
                  >
                    <span className="text-on-surface font-medium">{member.name}</span>
                    <span className="font-mono text-primary font-medium tabular-nums">
                      {member.usn}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-surface-recessed border border-border-hairline rounded-sm p-5">
              <span className="font-eyebrow text-eyebrow uppercase text-gold-light block mb-3 indic-safe">
                {t.impact.guidesHeading}
              </span>
              <ul className="flex flex-col gap-4 text-body-sm">
                <li className="border-b border-border-hairline pb-3">
                  <p className="text-on-surface font-semibold">Dr. Mohan D N</p>
                  <p className="text-on-surface-muted">{t.impact.guide1Role}</p>
                </li>
                <li>
                  <p className="text-on-surface font-semibold">Ms. Prathiba R</p>
                  <p className="text-on-surface-muted">{t.impact.guide2Role}</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
};
