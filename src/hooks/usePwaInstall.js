import { useCallback, useEffect, useRef, useState } from 'react';

function isAppStandalone() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

function hasNativeWebInstall() {
  return (
    typeof Navigator !== 'undefined' &&
    typeof Navigator.prototype.install === 'function'
  );
}

/**
 * Manages PWA installation via the Web Install API (`navigator.install()`)
 * with graceful fallback to `beforeinstallprompt` for Chromium browsers.
 */
export function usePwaInstall(messages) {
  const deferredPromptRef = useRef(null);
  const [isStandalone, setIsStandalone] = useState(isAppStandalone);
  const [hasDeferredPrompt, setHasDeferredPrompt] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [installStatus, setInstallStatus] = useState('');

  const supportsWebInstall = hasNativeWebInstall();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (event) => {
      if (event.matches) {
        setIsStandalone(true);
        deferredPromptRef.current = null;
        setHasDeferredPrompt(false);
      }
    };

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      deferredPromptRef.current = event;
      if (!supportsWebInstall) {
        setHasDeferredPrompt(true);
      }
    };

    const handleAppInstalled = () => {
      deferredPromptRef.current = null;
      setHasDeferredPrompt(false);
      setIsStandalone(true);
      setInstallStatus(messages.statusInstalled);
    };

    mediaQuery.addEventListener('change', handleDisplayModeChange);
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      mediaQuery.removeEventListener('change', handleDisplayModeChange);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [supportsWebInstall, messages.statusInstalled]);

  const canInstall = !isStandalone && (supportsWebInstall || hasDeferredPrompt);

  const handleInstall = useCallback(async () => {
    if (isInstalling) return;
    setIsInstalling(true);

    try {
      if (supportsWebInstall) {
        // Call directly from click handler to retain transient user activation.
        await navigator.install();
        setInstallStatus(messages.statusInstalled);
        setIsStandalone(true);
      } else if (deferredPromptRef.current) {
        // Save and clear single-use prompt before awaiting user choice.
        const promptEvent = deferredPromptRef.current;
        deferredPromptRef.current = null;
        setHasDeferredPrompt(false);

        await promptEvent.prompt();
        const { outcome } = await promptEvent.userChoice;

        setInstallStatus(
          outcome === 'accepted'
            ? messages.statusInstalled
            : messages.statusCanceled
        );
        if (outcome === 'accepted') {
          setIsStandalone(true);
        }
      }
    } catch (error) {
      if (error?.name === 'AbortError') {
        setInstallStatus(messages.statusCanceled);
      } else {
        setInstallStatus(messages.statusError);
        console.error(error);
      }
    } finally {
      setIsInstalling(false);
    }
  }, [isInstalling, supportsWebInstall, messages]);

  return {
    canInstall,
    isInstalling,
    installStatus,
    handleInstall,
  };
}
