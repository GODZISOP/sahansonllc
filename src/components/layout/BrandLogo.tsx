export function BrandMark({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Interlocking S&S Architectural Monogram */}
      <path
        d="M15.5 6.5H10C8.343 6.5 7 7.843 7 9.5C7 11.157 8.343 12.5 10 12.5H14C15.657 12.5 17 13.843 17 15.5C17 17.157 15.657 18.5 14 18.5H8.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Signal Amber Wholesale Growth Diagonal */}
      <path
        d="M6.5 14.5L17.5 8.5"
        stroke="#FF7A00"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="17.5" cy="8.5" r="1.8" fill="#FF7A00" />
    </svg>
  );
}
