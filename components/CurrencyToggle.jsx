"use client";

const OPTIONS = [
  { value: "ZAR", label: "R ZAR" },
  { value: "USD", label: "$ USD" },
];

export default function CurrencyToggle({ currency, onChange, dark = false }) {
  return (
    <div
      role="group"
      aria-label="Display prices in"
      className={`inline-flex rounded-full p-1 text-xs font-bold ${
        dark ? "bg-white/10 border border-white/20" : "bg-white border border-primary/20"
      }`}
    >
      {OPTIONS.map(({ value, label }) => {
        const active = currency === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(value)}
            className={`px-3.5 py-1.5 rounded-full transition-colors ${
              active
                ? "bg-accent text-primary-dark"
                : dark
                  ? "text-white/80 hover:text-white"
                  : "text-primary hover:bg-primary/10"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
