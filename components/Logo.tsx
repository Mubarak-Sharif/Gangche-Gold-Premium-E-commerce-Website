export default function Logo({ size = 46 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="Gangche Gold logo" style={{ flexShrink: 0 }}>
      <circle cx="50" cy="50" r="47" fill="none" stroke="#d5a735" strokeWidth="3" />
      <circle cx="50" cy="50" r="40" fill="none" stroke="#d5a735" strokeWidth="1.2" opacity="0.65" />
      {/* Teen pahari chotiyan, darmiyan wali sab se unchi */}
      <path d="M14 68 L34 40 L44 54 L56 34 L68 52 L76 43 L88 68" fill="none" stroke="#d5a735" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M50 42 L56 34 L62 42 L58.5 40 L56 43.5 L53.5 40 Z" fill="#f7f3e9" />
      <path d="M20 76 H80" stroke="#d5a735" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="50" cy="24" r="3.2" fill="#d5a735" />
    </svg>
  );
}
