interface ToggleProps {
  on: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}

export function Toggle({ on, onChange, label }: ToggleProps) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => onChange(!on)}
      className={`focusable relative h-8 w-14 shrink-0 rounded-full border transition-colors duration-200 ${
        on ? 'border-accent-400/60 bg-accent-500/30' : 'border-white/15 bg-white/10'
      }`}
    >
      <span
        className={`absolute top-1/2 h-6 w-6 -translate-y-1/2 rounded-full transition-all duration-200 ${
          on ? 'bg-accent-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]' : 'bg-frost-300'
        } ltr:left-1 ltr:group-data-[focused=true]:left-[calc(100%-1.75rem)] rtl:right-1`}
        style={{ left: on ? 'calc(100% - 1.75rem)' : '0.25rem' }}
      />
    </button>
  );
}

interface SliderProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export function Slider({ value, onChange, min = 0, max = 100, iconLeft, iconRight }: SliderProps) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="flex items-center gap-3">
      {iconLeft && <span className="text-frost-300">{iconLeft}</span>}
      <div
        role="slider"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        tabIndex={0}
        data-nav-id={undefined}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const ratio = (e.clientX - r.left) / r.width;
          onChange(Math.round(min + ratio * (max - min)));
        }}
        className="focusable group relative h-3 flex-1 rounded-full bg-white/10"
        style={{ outline: 'none' }}
      >
        <div
          className="absolute inset-y-0 rounded-full bg-gradient-to-r from-accent-600 to-accent-400 ltr:left-0 rtl:right-0"
          style={{ width: `${pct}%` }}
        />
        <div
          className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(56,189,248,0.9)] transition-transform group-data-[focused=true]:scale-125"
          style={{ [document.documentElement.dir === 'rtl' ? 'right' : 'left']: `calc(${pct}% - 10px)` }}
        />
      </div>
      {iconRight && <span className="text-frost-300">{iconRight}</span>}
      <span className="w-12 text-right font-mono text-sm font-semibold text-accent-300" dir="ltr">
        {value}%
      </span>
    </div>
  );
}
