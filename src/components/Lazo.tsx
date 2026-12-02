export function Lazo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 70" aria-hidden="true">
      <path d="M60 34C44 6 12 6 16 26c3 14 28 12 44 8z" fill="#fff6e6" opacity=".92" />
      <path d="M60 34c16-28 48-28 44-8-3 14-28 12-44 8z" fill="#fff6e6" opacity=".92" />
      <path d="M58 34 40 66l10-2 6 6 6-30z" fill="#fbe9c8" />
      <path d="M62 34 80 66l-10-2-6 6-6-30z" fill="#fbe9c8" />
      <ellipse cx="60" cy="34" rx="8" ry="7" fill="#fff" />
    </svg>
  )
}
