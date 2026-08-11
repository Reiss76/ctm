import { useState } from 'react';
import StatusDot from './components/StatusDot';
import CardPreview from './components/CardPreview';
import Toggle from './components/Toggle';
import ToastContainer from './components/ToastContainer';
import { usePrinterStatus } from './hooks/usePrinterStatus';
import { useToasts } from './hooks/useToasts';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://192.168.100.67:8080';

export default function App() {
  const printerStatus = usePrinterStatus();
  const { toasts, addToast, dismiss } = useToasts();

  const [name, setName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [emboss, setEmboss] = useState(false);
  const [printing, setPrinting] = useState(false);

  const canPrint = printerStatus === 'ready' && name.trim().length > 0 && !printing;

  const handleNameChange = (val: string) => {
    setName(val.toUpperCase().slice(0, 26));
  };

  const handleCardNumberChange = (val: string) => {
    // Allow digits, spaces, dashes — strip other chars
    const cleaned = val.replace(/[^0-9\s\-]/g, '').slice(0, 19);
    setCardNumber(cleaned);
  };

  const handlePrint = async () => {
    if (!canPrint) return;
    setPrinting(true);
    try {
      const res = await fetch(`${API_URL}/api/print`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), card_number: cardNumber.trim(), emboss }),
        signal: AbortSignal.timeout(30000),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        addToast('success', '✅ Tarjeta impresa');
        setName('');
        setCardNumber('');
        setEmboss(false);
      } else {
        addToast('error', data?.message ?? `Error ${res.status}: No se pudo imprimir la tarjeta.`);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Error de conexión con la impresora.';
      addToast('error', `❌ ${msg}`);
    } finally {
      setPrinting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* ── Header ── */}
      <header className="border-b border-slate-700 bg-slate-900/95 backdrop-blur sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo icon */}
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg">
              <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth={2}>
                <rect x="2" y="6" width="20" height="13" rx="2" />
                <path d="M2 10h20" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white leading-none">CTM</h1>
              <p className="text-xs text-slate-400 leading-none mt-0.5">Personalización de Tarjetas</p>
            </div>
          </div>
          <StatusDot status={printerStatus} />
        </div>
      </header>

      {/* ── Main ── */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">

        {/* Form card */}
        <section className="lg:w-96 flex-shrink-0 bg-slate-800 rounded-2xl border border-slate-700 shadow-xl p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-base font-semibold text-white">Datos de la tarjeta</h2>
            <p className="text-xs text-slate-400 mt-1">Completa los campos para personalizar e imprimir.</p>
          </div>

          {/* Nombre */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-sm font-medium text-slate-300">
              Nombre del titular <span className="text-red-400">*</span>
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="JUAN PÉREZ"
              maxLength={26}
              autoComplete="off"
              className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2.5 text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
            <div className="flex justify-between">
              <span className="text-xs text-slate-500">Máx. 26 caracteres · Se convierte a mayúsculas</span>
              <span className={`text-xs ${name.length >= 24 ? 'text-yellow-400' : 'text-slate-500'}`}>
                {name.length}/26
              </span>
            </div>
          </div>

          {/* Número de tarjeta */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="cardnum" className="text-sm font-medium text-slate-300">
              Número de tarjeta <span className="text-slate-500 font-normal">(opcional)</span>
            </label>
            <input
              id="cardnum"
              type="text"
              value={cardNumber}
              onChange={(e) => handleCardNumberChange(e.target.value)}
              placeholder="•••• •••• •••• ••••"
              maxLength={19}
              autoComplete="off"
              className="bg-slate-900 border border-slate-600 rounded-lg px-3 py-2.5 text-sm font-mono text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
            <span className="text-xs text-slate-500">Máx. 19 caracteres</span>
          </div>

          {/* Emboss toggle */}
          <div className="py-1">
            <Toggle
              checked={emboss}
              onChange={setEmboss}
              label="Relieve (embosado)"
              description="Activa el módulo de embosado al imprimir"
            />
          </div>

          {/* Divider */}
          <div className="border-t border-slate-700" />

          {/* Print button */}
          <button
            onClick={handlePrint}
            disabled={!canPrint}
            className={`w-full flex items-center justify-center gap-2.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200
              ${canPrint
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/40 active:scale-[0.98]'
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
              }`}
          >
            {printing ? (
              <>
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 11-8 8z" />
                </svg>
                Imprimiendo…
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" stroke="currentColor" strokeWidth={2}>
                  <polyline points="6 9 6 2 18 2 18 9" />
                  <path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" />
                  <rect x="6" y="14" width="12" height="8" />
                </svg>
                Imprimir Tarjeta
              </>
            )}
          </button>

          {printerStatus === 'offline' && (
            <p className="text-xs text-red-400 text-center -mt-3">
              ⚠ Impresora sin conexión — imposible imprimir
            </p>
          )}
          {printerStatus === 'loading' && (
            <p className="text-xs text-yellow-400 text-center -mt-3">
              Verificando estado de la impresora…
            </p>
          )}
        </section>

        {/* Right column: card preview */}
        <section className="flex-1 flex flex-col items-center justify-start gap-6 pt-2">
          <CardPreview name={name} cardNumber={cardNumber} />

          {/* Info panel */}
          <div className="w-full max-w-sm bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-xs text-slate-400 space-y-1">
            <p className="font-semibold text-slate-300 mb-2">Especificaciones</p>
            <p>• Formato ISO/IEC 7810 ID-1 (85.6 × 53.98 mm)</p>
            <p>• Impresora: R600 Retransfer</p>
            <p>• API: <span className="font-mono text-indigo-400">{API_URL}</span></p>
            {emboss && <p className="text-yellow-400">• Módulo de embosado activado</p>}
          </div>
        </section>
      </main>

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
