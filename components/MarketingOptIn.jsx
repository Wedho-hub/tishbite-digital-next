// Opt-in for marketing emails, shared by every free-resource form. Must stay
// unticked by default and optional: consent only counts if it's an active
// choice, and the resource is sent either way.
export default function MarketingOptIn({ id, checked, onChange, dark = false }) {
  return (
    <label
      htmlFor={id}
      className={`flex items-start gap-2.5 py-1 text-xs leading-relaxed cursor-pointer ${dark ? "text-white/90" : "text-text-muted"}`}
    >
      <input
        id={id}
        type="checkbox"
        name="marketingOptIn"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-primary cursor-pointer"
      />
      <span>Also email me occasional tips and offers from Tishbite Digital (optional).</span>
    </label>
  );
}
