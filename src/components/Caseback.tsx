export default function Caseback({ serial }: { serial: number | null }) {
  const text = serial ? `${String(serial).padStart(2, "0")} / 50` : "-- / 50";
  return (
    <svg key={serial} viewBox="0 0 100 100" role="img" aria-label={`Caseback ${text}`} className="caseback mx-auto mt-10 h-56 w-56">
      <circle cx="50" cy="50" r="48" fill="#9DA1A4" />
      <circle cx="50" cy="50" r="39" fill="#C4C7C9" stroke="#55595C" strokeWidth=".5" />
      <text className="engrave font-display" x="50" y="55" textAnchor="middle" fontSize="14">{text}</text>
      <text x="50" y="72" textAnchor="middle" fontSize="5" fill="#2B2E30">Watches Pro</text>
    </svg>
  );
}