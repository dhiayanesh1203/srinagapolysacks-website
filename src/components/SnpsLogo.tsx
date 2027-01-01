export function SnpsLogo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="SNPS Logo"
    >
      <ellipse cx="90" cy="50" rx="88" ry="48" fill="#002470" />
      <text
        x="90"
        y="68"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="var(--font-display), 'Arial Narrow', sans-serif"
        fontWeight="700"
        fontSize="54"
        letterSpacing="-1"
      >
        SNPS
      </text>
    </svg>
  );
}
