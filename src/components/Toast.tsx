import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info' | 'warning';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const isSuccess = toast.tone === 'success';
  const isWarning = toast.tone === 'warning';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 max-w-md bg-surface text-on-surface border border-border-strong border-t-2 border-t-primary rounded-md px-5 py-3.5 shadow-[0_16px_40px_-14px_rgba(17,24,21,0.16)] flex items-center gap-3 no-print"
    >
      {isSuccess ? (
        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
      ) : (
        <Info className={`w-4 h-4 shrink-0 ${isWarning ? 'text-warning' : 'text-gold-light'}`} />
      )}
      <p className="font-body text-body-sm text-on-surface">{toast.text}</p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-2 text-on-surface-muted hover:text-on-surface transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
