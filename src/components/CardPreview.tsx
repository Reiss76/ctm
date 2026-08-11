interface Props {
  name: string;
  cardNumber: string;
}

// ISO/IEC 7810 ID-1: 85.60mm × 53.98mm → ratio ≈ 1.586
export default function CardPreview({ name, cardNumber }: Props) {
  const displayName = name.trim() || 'NOMBRE DEL TITULAR';
  const displayNumber = cardNumber.trim();

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        Vista previa
      </span>

      {/* Card shell — fixed width, height driven by aspect ratio */}
      <div
        className="relative w-80 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 shadow-2xl border border-slate-300 overflow-hidden select-none"
        style={{ aspectRatio: '85.6 / 53.98' }}
      >
        {/* Decorative chip */}
        <div className="absolute top-5 left-6 w-10 h-7 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-500 shadow-inner" />

        {/* Mag stripe hint */}
        <div className="absolute top-0 right-0 w-10 h-full bg-gradient-to-b from-slate-400/30 to-slate-400/10" />

        {/* Hologram dot */}
        <div className="absolute bottom-5 right-6 w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 via-pink-300 to-yellow-300 opacity-70 blur-[1px]" />

        {/* Name — printed area */}
        <div className="absolute bottom-5 left-6 right-20">
          <p
            className={`font-mono font-bold tracking-wider truncate transition-all duration-200 ${
              name.trim() ? 'text-slate-900 text-sm' : 'text-slate-400 text-sm italic'
            }`}
          >
            {displayName}
          </p>
          {displayNumber && (
            <p className="font-mono text-xs tracking-widest text-slate-600 mt-0.5 truncate">
              {displayNumber}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
