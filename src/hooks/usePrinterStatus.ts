import { useEffect, useState } from 'react';
import type { PrinterStatus } from '../types';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://192.168.100.67:8080';

export function usePrinterStatus(): PrinterStatus {
  const [status, setStatus] = useState<PrinterStatus>('loading');

  useEffect(() => {
    let cancelled = false;

    const poll = async () => {
      try {
        const res = await fetch(`${API_URL}/api/status`, { signal: AbortSignal.timeout(4000) });
        if (cancelled) return;
        if (res.ok) {
          const data = await res.json();
          setStatus(data?.status === 'ready' ? 'ready' : 'offline');
        } else {
          setStatus('offline');
        }
      } catch {
        if (!cancelled) setStatus('offline');
      }
    };

    poll();
    const interval = setInterval(poll, 5000);
    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  return status;
}
