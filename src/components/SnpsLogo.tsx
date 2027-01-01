export function SnpsLogo({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 108"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="SNPS Logo"
    >
      <defs>
        {/* Inner oval clip creates the curved outer envelope matching the physical SNPS stamp */}
        <clipPath id="snpsOvalClip">
          <ellipse cx="100" cy="54" rx="86" ry="44" />
        </clipPath>
      </defs>

      {/* Crisp white halo for dark headers + deep navy SNPS oval */}
      <ellipse cx="100" cy="54" rx="98" ry="52" fill="#FFFFFF" />
      <ellipse cx="100" cy="54" rx="94" ry="48" fill="#002470" />

      {/* Fisheye-bulged letterforms: taller center N/P, curved outer S/S hugging the oval */}
      <g clipPath="url(#snpsOvalClip)" fill="#FFFFFF" fontFamily="var(--font-display), 'Arial Narrow', Impact, sans-serif" fontWeight="700" textAnchor="middle">
        <text x="36" y="75" fontSize="62" transform="scale(0.92, 1.06) translate(3, -3)">
          S
        </text>
        <text x="78" y="81" fontSize="76" transform="scale(0.96, 1.12) translate(3, -6)">
          N
        </text>
        <text x="122" y="81" fontSize="76" transform="scale(0.96, 1.12) translate(5, -6)">
          P
        </text>
        <text x="164" y="75" fontSize="62" transform="scale(0.92, 1.06) translate(14, -3)">
          S
        </text>
      </g>
    </svg>
  );
}
