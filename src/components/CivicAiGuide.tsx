import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send, X } from 'lucide-react';
import { Language, PropertyRecord, TaxBreakdown } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { calculatePropertyTax, formatINR, useProperties } from '../context/PropertyContext';
import { ProtocolCompassIcon } from './CivicIcons';

interface CivicAiGuideProps {
  open: boolean;
  onToggle: (open: boolean) => void;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  offlineFallback?: boolean;
}

function buildDeterministicFallback(
  question: string,
  lang: Language,
  prop: PropertyRecord,
  tax: TaxBreakdown
): string {
  const q = question.toLowerCase();
  const isSandboxQ =
    q.includes('sandbox') ||
    q.includes('real') ||
    q.includes('ಸ್ಯಾಂಡ್') ||
    q.includes('ನಿಜ') ||
    q.includes('सैंडबॉक्स') ||
    q.includes('वास्तविक');
  const isCessQ =
    q.includes('cess') ||
    q.includes('5%') ||
    q.includes('ಸೆಸ್') ||
    q.includes('ನೈರ್ಮಲ್ಯ') ||
    q.includes('उपकर') ||
    q.includes('स्वच्छता');

  if (lang === 'kn') {
    if (isSandboxQ) {
      return `ಈ ಪೋರ್ಟಲ್ SJCIT 1BCP308 ಸಮುದಾಯ ಯೋಜನೆಗಾಗಿ ಸ್ಯಾಂಡ್‌ಬಾಕ್ಸ್ ಸಿಮ್ಯುಲೇಶನ್ ಆಗಿದೆ. ಯಾವುದೇ ನೈಜ ಹಣ ಕಡಿತವಾಗುವುದಿಲ್ಲ; ನೈಜ ಸರ್ಕಾರಿ ಬಳಕೆಗೆ ಕರ್ನಾಟಕ ಖಜಾನೆ-II ಮತ್ತು UIDAI ಆಧಾರ್ eKYC ಅಗತ್ಯ.`;
    }
    if (isCessQ) {
      return `${prop.id} ಆಸ್ತಿಗೆ ಮೂಲ ಮನೆ ತೆರಿಗೆ ${formatINR(tax.baseTax)}. ಇದರ 5% ನೈರ್ಮಲ್ಯ ಮತ್ತು ಕುಡಿಯುವ ನೀರಿನ ಸೆಸ್ ${formatINR(tax.sanitationCess)} ಆಗಿದೆ. ಇದು ಗ್ರಾಮ ಪಂಚಾಯತ್ ಸ್ವಚ್ಛತೆ ಮತ್ತು ನೀರು ಪೂರೈಕೆಗೆ ಬಳಸಲಾಗುತ್ತದೆ.`;
    }
    return `${prop.id} (${prop.ownerName}) ಮೌಲ್ಯಮಾಪನ: ${prop.areaSqFt} ಚ.ಅಡಿ (${prop.category}) — ಮೂಲ ತೆರಿಗೆ ${formatINR(tax.baseTax)}, 5% ಸೆಸ್ ${formatINR(tax.sanitationCess)}, ವಿಳಂಬ ದಂಡ (${prop.monthsOverdue} ತಿಂಗಳು × 2%) ${formatINR(tax.latePenalty)}. ಒಟ್ಟು ಮೊತ್ತ: ${formatINR(tax.totalDue)}.`;
  }

  if (lang === 'hi') {
    if (isSandboxQ) {
      return `यह पोर्टल SJCIT 1BCP308 सामुदायिक प्रोजेक्ट के लिए सैंडबॉक्स सिमुलेशन है। इसमें कोई वास्तविक बैंक राशि नहीं कटती; वास्तविक सरकारी संचालन हेतु कर्नाटक खजाने-II और UIDAI आधार eKYC जोड़ा जाता है।`;
    }
    if (isCessQ) {
      return `संपत्ति ${prop.id} का मूल गृह कर ${formatINR(tax.baseTax)} है। इसका 5% स्वच्छता एवं जल उपकर ${formatINR(tax.sanitationCess)} बनता है, जो ग्राम पंचायत की स्वच्छता व पेयजल सेवाओं में उपयोग होता है।`;
    }
    return `${prop.id} (${prop.ownerName}) कर विवरण: ${prop.areaSqFt} वर्ग फुट (${prop.category}) — मूल कर ${formatINR(tax.baseTax)}, 5% उपकर ${formatINR(tax.sanitationCess)}, विलंब शुल्क (${prop.monthsOverdue} माह × 2%) ${formatINR(tax.latePenalty)}। कुल राशि: ${formatINR(tax.totalDue)}।`;
  }

  if (isSandboxQ) {
    return `This portal operates in Sandbox Simulation mode for the SJCIT 1BCP308 Community Project—no real funds are debited. Live municipal production integrates Karnataka Khajane-II state treasury APIs and UIDAI Aadhaar eKYC.`;
  }
  if (isCessQ) {
    return `For property ${prop.id}, the statutory 5% Sanitation & Water Cess is 5% of the ${formatINR(tax.baseTax)} Base House Tax, equaling ${formatINR(tax.sanitationCess)}. This funds Gram Panchayat civic sanitation and drinking water maintenance.`;
  }
  return `Assessment for ${prop.id} (${prop.ownerName}, ${prop.areaSqFt} sq. ft. ${prop.category}): Base Tax ${formatINR(tax.baseTax)} + 5% Sanitation Cess ${formatINR(tax.sanitationCess)} + Late Penalty (${prop.monthsOverdue} mo × 2%) ${formatINR(tax.latePenalty)} = Total ${formatINR(tax.totalDue)}.`;
}

export const CivicAiGuide: React.FC<CivicAiGuideProps> = ({ open, onToggle }) => {
  const { lang, t } = useLanguage();
  const { activeProperty } = useProperties();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  const tax = calculatePropertyTax(
    activeProperty.areaSqFt,
    activeProperty.category,
    activeProperty.monthsOverdue
  );

  // Sync initial welcome message when language changes and no conversation started yet
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0 || (prev.length === 1 && prev[0].id === 'welcome')) {
        return [{ id: 'welcome', role: 'assistant', text: t.aiGuide.welcome }];
      }
      return prev;
    });
  }, [t.aiGuide.welcome]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  const sendQuestion = async (questionText: string) => {
    const clean = questionText.trim();
    if (!clean || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/civic-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          lang,
          property: {
            id: activeProperty.id,
            ownerName: activeProperty.ownerName,
            wardDisplay: t.enums.wards[activeProperty.wardKey],
            category: activeProperty.category,
            areaSqFt: activeProperty.areaSqFt,
            status: activeProperty.status,
            monthsOverdue: activeProperty.monthsOverdue,
            baseTax: tax.baseTax,
            sanitationCess: tax.sanitationCess,
            latePenalty: tax.latePenalty,
            totalDue: tax.totalDue,
            transactionHash: activeProperty.transactionHash,
          },
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as { reply?: string };
      if (!data.reply) {
        throw new Error('Empty reply');
      }

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: data.reply as string },
      ]);
    } catch {
      const fallback = buildDeterministicFallback(clean, lang, activeProperty, tax);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: fallback,
          offlineFallback: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-5 z-40 no-print">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label={t.aiGuide.title}
            className="mb-3 w-[calc(100vw-2.5rem)] sm:w-[390px] bg-surface border border-border-strong rounded-md shadow-[0_20px_50px_-14px_rgba(17,24,21,0.16)] flex flex-col overflow-hidden"
          >
            {/* Thin Deep Cypress & Metallic Gold Top Rule */}
            <div className="h-[3px] w-full bg-gradient-to-r from-primary via-gold-dark to-primary" />

            {/* Pure White / Whisper Gray Drawer Header */}
            <header className="bg-surface px-5 py-4 border-b border-border-hairline flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <ProtocolCompassIcon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-headline text-label-lg text-on-surface indic-safe">
                    {t.aiGuide.title}
                  </h2>
                  <p className="font-body text-[12px] text-on-surface-muted">
                    {t.aiGuide.subtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggle(false)}
                aria-label="Close Civic AI Guide"
                className="p-1 rounded-sm text-on-surface-muted hover:text-on-surface hover:bg-surface-recessed"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            {/* Active Property Context Ribbon */}
            <div className="px-5 py-2 bg-surface-recessed border-b border-border-hairline flex items-center justify-between gap-2 text-[12px]">
              <span className="font-label text-on-surface-muted indic-safe">
                {t.aiGuide.contextPrefix}{' '}
                <strong className="font-mono text-primary">{activeProperty.id}</strong>
              </span>
              <span className="font-mono text-gold-light tabular-nums">
                {formatINR(tax.totalDue)} · {t.enums.status[activeProperty.status]}
              </span>
            </div>

            {/* Messages Scroll View on Pure White */}
            <div
              ref={listRef}
              className="p-4 h-72 overflow-y-auto flex flex-col gap-3 bg-surface"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[88%] rounded-sm px-3.5 py-2.5 text-body-sm ${
                    msg.role === 'user'
                      ? 'self-end bg-primary text-on-primary'
                      : 'self-start bg-surface-recessed border border-border-hairline text-on-surface'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  {msg.offlineFallback && (
                    <span className="block mt-1.5 font-mono text-[10px] text-gold-light indic-safe">
                      {t.aiGuide.offlineTag}
                    </span>
                  )}
                </div>
              ))}

              {loading && (
                <div className="self-start bg-surface-recessed border border-border-hairline rounded-sm px-3.5 py-2 text-body-sm text-on-surface-muted">
                  {t.aiGuide.thinking}
                </div>
              )}
            </div>

            {/* 3 Translated Quick-Question Chips */}
            <div className="px-4 py-2.5 border-t border-border-hairline bg-surface flex flex-wrap gap-1.5">
              {t.aiGuide.quickQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendQuestion(q)}
                  className="text-left px-2.5 py-1 rounded-badge bg-surface-recessed hover:bg-gold-wash border border-border-hairline text-[11px] font-label text-on-surface transition-colors duration-150 indic-safe"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 border-t border-border-hairline bg-surface flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t.aiGuide.inputPlaceholder}
                className="flex-1 px-3 py-2 rounded-sm bg-surface-recessed border border-border-hairline text-body-sm text-on-surface placeholder:text-on-surface-muted focus:bg-surface focus:border-border-strong focus:ring-1 focus:ring-primary focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label={t.aiGuide.sendBtn}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-primary text-on-primary hover:bg-primary-hover disabled:opacity-50 font-label text-label-sm transition-colors duration-150 shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="indic-safe">{t.aiGuide.sendBtn}</span>
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Deep Institutional Cypress (#0F3D31) & Metallic Gold (#B88C32) Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => onToggle(!open)}
          aria-expanded={open}
          aria-label={t.aiGuide.buttonLabel}
          className="h-13 px-4 rounded-full bg-primary text-on-primary border-2 border-gold-dark hover:bg-primary-hover shadow-[0_12px_28px_-8px_rgba(15,61,49,0.38)] inline-flex items-center gap-2.5 transition-transform duration-150 hover:scale-[1.03]"
        >
          <ProtocolCompassIcon className="w-5 h-5 text-white shrink-0" />
          <span className="font-label text-label-sm whitespace-nowrap indic-safe">
            {t.aiGuide.buttonLabel}
          </span>
        </button>
      </div>
    </div>
  );
};
