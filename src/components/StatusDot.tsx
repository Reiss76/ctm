import type { PrinterStatus } from '../types';

interface Props {
  status: PrinterStatus;
}

const labels: Record<PrinterStatus, string> = {
  ready: 'Impresora lista',
  offline: 'Impresora sin conexión',
  loading: 'Verificando…',
};

const dotClass: Record<PrinterStatus, string> = {
  ready: 'bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.5)]',
  offline: 'bg-red-500 shadow-[0_0_8px_2px_rgba(239,68,68,0.45)]',
  loading: 'bg-yellow-400 animate-pulse',
};

export default function StatusDot({ status }: Props) {
  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block w-2.5 h-2.5 rounded-full ${dotClass[status]}`} />
      <span className="text-sm font-medium text-slate-300">{labels[status]}</span>
    </div>
  );
}
