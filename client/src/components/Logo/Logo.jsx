import "./Logo.css";

/**
 * Brand mark. Draws a headphone badge by default.
 * To use your own logo file: <Logo src="/img/logo.svg" /> (put the file in /public/img).
 */
export default function Logo({ src, size = 34 }) {
  if (src) return <img className="logo" src={src} alt="" width={size} height={size} />;
  return (
    <svg className="logo" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#a855f7" />
      <path d="M8 19v-3a8 8 0 0 1 16 0v3" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="6" y="17.5" width="5" height="8" rx="2" fill="#ffffff" />
      <rect x="21" y="17.5" width="5" height="8" rx="2" fill="#ffffff" />
    </svg>
  );
}
