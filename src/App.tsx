import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WorkspaceId } from './types';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { PropertyProvider, useProperties } from './context/PropertyContext';
import { CursorAuraCanvas } from './components/CursorAuraCanvas';
import { NavbarAndRail, WORKSPACE_ORDER } from './components/NavbarAndRail';
import { Toast, ToastMessage } from './components/Toast';
import { RegisterPropertyModal } from './components/RegisterPropertyModal';
import { CivicAiGuide } from './components/CivicAiGuide';
import { CitizenPortal } from './screens/CitizenPortal';
import { PaymentVault } from './screens/PaymentVault';
import { AdminDashboard } from './screens/AdminDashboard';
import { ImpactCredits } from './screens/ImpactCredits';

const AppShell: React.FC = () => {
  const { t } = useLanguage();
  const { properties, setActivePropertyId, registerProperty } = useProperties();

  const [workspace, setWorkspace] = useState<WorkspaceId>('portal');
  const [beamKey, setBeamKey] = useState(1);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 4200);
  }, []);

  const switchWorkspace = useCallback((next: WorkspaceId) => {
    setWorkspace((prev) => {
      if (prev !== next) {
        setBeamKey((k) => k + 1);
      }
      return next;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Global ArrowLeft / ArrowRight workspace switching (strictly ignoring inputs/modals/drawers)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (registerModalOpen || aiOpen) return;

      const activeEl = document.activeElement;
      if (activeEl) {
        const tag = activeEl.tagName.toLowerCase();
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          (activeEl as HTMLElement).isContentEditable ||
          activeEl.closest('[role="dialog"]')
        ) {
          return;
        }
      }

      const idx = WORKSPACE_ORDER.indexOf(workspace);
      if (e.key === 'ArrowRight') {
        const nextIdx = (idx + 1) % WORKSPACE_ORDER.length;
        switchWorkspace(WORKSPACE_ORDER[nextIdx]);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx = (idx - 1 + WORKSPACE_ORDER.length) % WORKSPACE_ORDER.length;
        switchWorkspace(WORKSPACE_ORDER[prevIdx]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [workspace, registerModalOpen, aiOpen, switchWorkspace]);

  const handleProceedToVault = useCallback(
    (propertyId: string) => {
      setActivePropertyId(propertyId);
      switchWorkspace('vault');
    },
    [setActivePropertyId, switchWorkspace]
  );

  const handleInspectFromAdmin = useCallback(
    (propertyId: string) => {
      setActivePropertyId(propertyId);
      switchWorkspace('portal');
    },
    [setActivePropertyId, switchWorkspace]
  );

  return (
    <div className="min-h-screen flex flex-col relative bg-canvas text-on-surface font-body antialiased">
      <CursorAuraCanvas />

      <NavbarAndRail
        activeWorkspace={workspace}
        onSelectWorkspace={switchWorkspace}
        beamKey={beamKey}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={workspace}
            initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
            animate={{
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              y: -12,
              filter: 'blur(3px)',
              transition: { duration: 0.2, ease: 'easeIn' },
            }}
          >
            {workspace === 'portal' && (
              <CitizenPortal onProceedToVault={handleProceedToVault} />
            )}

            {workspace === 'vault' && <PaymentVault onShowToast={showToast} />}

            {workspace === 'admin' && (
              <AdminDashboard
                onOpenRegisterModal={() => setRegisterModalOpen(true)}
                onInspectProperty={handleInspectFromAdmin}
                onOpenReceipt={handleProceedToVault}
                onShowToast={showToast}
              />
            )}

            {workspace === 'impact' && <ImpactCredits />}
          </motion.div>
        </AnimatePresence>
      </main>

      <RegisterPropertyModal
        open={registerModalOpen}
        existingIds={properties.map((p) => p.id)}
        onClose={() => setRegisterModalOpen(false)}
        onRegister={(input) => {
          registerProperty(input);
          showToast(`${t.toasts.propertyRegisteredPrefix} ${input.id}`, 'success');
        }}
      />

      <CivicAiGuide open={aiOpen} onToggle={setAiOpen} />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <PropertyProvider>
        <AppShell />
      </PropertyProvider>
    </LanguageProvider>
  );
}
