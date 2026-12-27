/** An original sky dragon, drawn for this project. Decoration only. */
export function Dragon() {
  return (
    <svg viewBox="0 0 220 80" className="dragon pointer-events-none absolute left-0 top-2 -z-10 w-24 sm:top-3 sm:w-40 opacity-90" aria-hidden="true">
      <path d="M8 52c22-30 40 22 66 0s40-30 62-8 30 12 44-4" fill="none" stroke="#34d399" strokeWidth="14" strokeLinecap="round" />
      <path d="M8 52c22-30 40 22 66 0s40-30 62-8 30 12 44-4" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" strokeDasharray="2 12" />
      <path d="M172 28q22-16 40 0l-8 6 10 8q-20 16-40 2z" fill="#34d399" stroke="#111827" strokeWidth="3" strokeLinejoin="round" />
      <path d="M182 24l-4-16 14 12M198 22l8-14 2 18M212 42q10 4 6 16" fill="none" stroke="#fde047" strokeWidth="4" strokeLinecap="round" />
      <circle cx="194" cy="34" r="4" fill="#111827" />
    </svg>
  );
}
