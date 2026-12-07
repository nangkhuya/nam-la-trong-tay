import { RefreshCw, WifiOff, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

export function PwaUpdateToast() {
  const [offlineReadyDismissed, setOfflineReadyDismissed] = useState(false);
  const [isOffline, setIsOffline] = useState(typeof navigator !== 'undefined' ? !navigator.onLine : false);

  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      // Check for updates every 15 minutes and when app returns to foreground
      setInterval(() => {
        registration.update().catch(() => {});
      }, 15 * 60 * 1000);

      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          registration.update().catch(() => {});
        }
      });
    },
  });

  useEffect(() => {
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  if (needRefresh) {
    return (
      <div
        className="fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto sm:w-96 z-50 rounded-2xl p-4 border shadow-xl flex items-center justify-between gap-3"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--accent-saffron)',
        }}
      >
        <div className="text-xs sm:text-sm">
          <p className="font-bold" style={{ color: 'var(--accent-saffron)' }}>
            Đã có bản cập nhật mới
          </p>
          <p style={{ color: 'var(--text-secondary)' }}>
            Bấm cập nhật để nhận bài học và tính năng mới nhất.
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => updateServiceWorker(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white cursor-pointer"
            style={{ backgroundColor: 'var(--accent-leaf)' }}
          >
            <RefreshCw className="w-3.5 h-3.5" /> Cập nhật
          </button>
          <button
            onClick={() => setNeedRefresh(false)}
            className="p-1.5 rounded-lg cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  if (offlineReady && !offlineReadyDismissed) {
    return (
      <div
        className="fixed bottom-20 lg:bottom-6 right-4 left-4 sm:left-auto sm:w-80 z-50 rounded-2xl p-3.5 border shadow-lg flex items-center justify-between gap-2 text-xs"
        style={{
          backgroundColor: 'var(--accent-leaf-soft)',
          borderColor: 'var(--accent-leaf)',
          color: 'var(--accent-leaf)',
        }}
      >
        <span className="font-medium">Ứng dụng đã sẵn sàng dùng ngoại tuyến (Offline).</span>
        <button
          onClick={() => {
            setOfflineReady(false);
            setOfflineReadyDismissed(true);
          }}
          className="p-1 cursor-pointer"
          aria-label="Đóng"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  if (isOffline) {
    return (
      <div
        className="fixed top-14 lg:top-4 right-4 z-40 rounded-full px-3 py-1.5 border text-[11px] font-semibold flex items-center gap-1.5 shadow-sm"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-muted)',
        }}
      >
        <WifiOff className="w-3.5 h-3.5" />
        <span>Đang đọc ngoại tuyến</span>
      </div>
    );
  }

  return null;
}
