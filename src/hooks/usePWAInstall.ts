import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

// Capture beforeinstallprompt globally at module load so React remounts
// (e.g. login -> home transition) or slow renders never lose the prompt.
let globalDeferredPrompt: BeforeInstallPromptEvent | null = null;
let globalInstalled = false;
let globalListenerAttached = false;
const subscribers = new Set<() => void>();

function notifySubscribers() {
  subscribers.forEach((cb) => cb());
}

function detectIsInstalled(): boolean {
  if (typeof window === 'undefined') return false;
  const isNativeCapacitor = Boolean(
    (
      window as { Capacitor?: { isNativePlatform?: () => boolean } }
    ).Capacitor?.isNativePlatform?.()
  );
  if (isNativeCapacitor) return true;
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  return isStandalone || globalInstalled;
}

function ensureGlobalListeners() {
  if (typeof window === 'undefined' || globalListenerAttached) return;
  globalListenerAttached = true;

  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    globalDeferredPrompt = e as BeforeInstallPromptEvent;
    notifySubscribers();
  });

  window.addEventListener('appinstalled', () => {
    globalInstalled = true;
    globalDeferredPrompt = null;
    notifySubscribers();
  });
}

// Attach immediately when this module loads
ensureGlobalListeners();

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(globalDeferredPrompt);
  const [isInstalled, setIsInstalled] = useState<boolean>(detectIsInstalled);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    ensureGlobalListeners();

    const sync = () => {
      setDeferredPrompt(globalDeferredPrompt);
      setIsInstalled(detectIsInstalled());
    };

    subscribers.add(sync);
    sync();

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    return () => {
      subscribers.delete(sync);
    };
  }, []);

  const install = async () => {
    if (!globalDeferredPrompt) return false;
    const promptEvent = globalDeferredPrompt;
    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      globalDeferredPrompt = null;
      if (outcome === 'accepted') {
        globalInstalled = true;
        notifySubscribers();
        return true;
      }
      notifySubscribers();
      return false;
    } catch {
      globalDeferredPrompt = null;
      notifySubscribers();
      return false;
    }
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return isOnline;
}
