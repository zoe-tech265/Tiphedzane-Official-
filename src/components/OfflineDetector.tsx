import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WifiOff, Wifi, AlertTriangle, X } from 'lucide-react';

export const OfflineDetector: React.FC = () => {
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);
  const [showBackOnline, setShowBackOnline] = useState<boolean>(false);
  const [showClickAlert, setShowClickAlert] = useState<boolean>(false);
  const [lastClickedElement, setLastClickedElement] = useState<string>('');

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setShowBackOnline(true);
      setShowClickAlert(false);
      const timer = setTimeout(() => {
        setShowBackOnline(false);
      }, 4000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOffline(true);
      setShowBackOnline(false);
    };

    // Global document click listener to catch click attempts while offline
    const handleDocumentClick = (e: MouseEvent) => {
      if (!navigator.onLine) {
        const target = e.target as HTMLElement;
        // Check if the clicked element or any parent is a button, link, form input, or interactive action
        const interactive = target.closest('button, a, input[type="submit"], input[type="button"], [role="button"]');
        
        if (interactive) {
          // Check if the interactive element is inside our own offline/online banners or offline alert modal
          if (
            interactive.closest('#offline-banner') ||
            interactive.closest('#online-banner') ||
            interactive.closest('[data-offline-bypass="true"]')
          ) {
            return; // Let it pass normally!
          }

          // Smart Interception:
          // We only want to block actions that ACTUALLY require internet (e.g. external links, form submissions)
          // We should NEVER block internal client-side navigation (like 'Return Home', 'Back', tabs, accordions)
          let isExternalLink = false;
          let isFormSubmit = false;
          let isRestricted = false;

          // Check for external links
          if (interactive.tagName === 'A') {
            const href = interactive.getAttribute('href');
            if (href) {
              const isAbsolute = href.startsWith('http://') || href.startsWith('https://') || href.startsWith('//');
              const isSameOrigin = href.includes(window.location.origin) || href.startsWith('/');
              if (isAbsolute && !isSameOrigin) {
                isExternalLink = true;
              }
            }
          }

          // Check for form submissions
          if (interactive.getAttribute('type') === 'submit' || interactive.closest('form')) {
            const form = interactive.closest('form');
            if (form && !form.getAttribute('data-offline-bypass')) {
              isFormSubmit = true;
            }
          }

          // Check for elements explicitly requiring online access
          if (interactive.getAttribute('data-need-online') === 'true') {
            isRestricted = true;
          }

          // Only intercept and alert if the action genuinely requires internet
          if (isExternalLink || isFormSubmit || isRestricted) {
            e.preventDefault();
            e.stopPropagation();

            // Nice, user-friendly labels for the toast
            let label = 'this action';
            if (isExternalLink) {
              label = 'external link';
            } else if (isFormSubmit) {
              label = 'form submission';
            } else {
              const btnText = interactive.textContent?.trim().slice(0, 20) || '';
              label = btnText ? `"${btnText}"` : 'this action';
            }

            setLastClickedElement(label);
            setShowClickAlert(true);

            // Auto-hide click alert after 3.5 seconds
            const alertTimer = setTimeout(() => {
              setShowClickAlert(false);
            }, 3500);

            return () => clearTimeout(alertTimer);
          }

          // Otherwise, we let the click pass through! The user is free to click "Return Home", "Back", menu links, and close modal dialogs.
        }
      }
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    document.addEventListener('click', handleDocumentClick, true); // Use capture to intercept early

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      document.removeEventListener('click', handleDocumentClick, true);
    };
  }, []);

  return (
    <AnimatePresence>
      {/* 1. TOP STATUS BAR: ALWAYS THERE WHEN OFFLINE - SLIM & STATIC (NOT BEEPIN/FLASHING) */}
      {isOffline && (
        <motion.div
          id="offline-banner"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          className="fixed top-0 left-0 right-0 z-[9999] bg-slate-900 text-slate-300 py-1.5 px-4 border-b border-slate-800 text-center flex items-center justify-center gap-2 text-[11px] font-mono select-none"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
          <span>OFFLINE MODE &bull; DISPLAYING SAVED CONTENT</span>
        </motion.div>
      )}

      {/* 2. SUCCESS STATUS BAR: BACK ONLINE */}
      {showBackOnline && (
        <motion.div
          id="online-banner"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -50, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          className="fixed top-0 left-0 right-0 z-[9999] bg-emerald-700 text-emerald-50 py-1.5 px-4 border-b border-emerald-800 text-center flex items-center justify-center gap-2 text-[11px] font-mono select-none"
        >
          <Wifi className="w-3.5 h-3.5 shrink-0" />
          <span>YOUR CONNECTION IS RESTORED!</span>
        </motion.div>
      )}

      {/* 3. INTERACTIVE CLICK ALERT: FLOATING NON-BLOCKING TOAST */}
      {showClickAlert && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 z-[10000] bg-slate-900/95 backdrop-blur-xs text-white border border-slate-800 rounded-2xl p-4 shadow-xl flex items-start gap-3"
        >
          <div className="p-1.5 bg-amber-500/20 text-amber-400 rounded-lg shrink-0 mt-0.5">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div className="space-y-1 text-left flex-grow">
            <h4 className="text-xs font-mono font-bold text-slate-100 uppercase tracking-wider">Connection Lost</h4>
            <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
              You are offline. Cannot perform <span className="text-amber-400 font-semibold">{lastClickedElement}</span> without a network connection.
            </p>
          </div>
          <button 
            onClick={() => setShowClickAlert(false)}
            className="text-slate-500 hover:text-slate-300 shrink-0 p-0.5 rounded-full hover:bg-slate-850 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
