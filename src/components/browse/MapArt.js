/** Stylised West Ahmedabad map (design's light map). */
export default function MapArt() {
  const label = { fontFamily: "JetBrains Mono, monospace", fontSize: 9, fill: "#5C5F5C", letterSpacing: 0.6 };
  const blocks = [
    [30, 30, 110, 80], [170, 30, 120, 80], [320, 30, 120, 80], [470, 30, 100, 80],
    [30, 190, 110, 100], [170, 190, 120, 100], [470, 190, 100, 100],
    [30, 340, 110, 70], [170, 340, 120, 70], [320, 340, 120, 70], [470, 340, 100, 70],
  ];
  return (
    <svg viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden="true">
      <rect width="600" height="440" fill="#F5F7F2" />
      {blocks.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="6" fill="#FFFFFF" stroke="#DCDED4" strokeWidth="1.5" />
      ))}
      <rect x="320" y="190" width="120" height="100" rx="8" fill="#F1FBD6" stroke="#B7F500" strokeWidth="1.5" />
      <text x="380" y="244" textAnchor="middle" {...label}>VASTRAPUR LAKE</text>
      <path d="M0 150 H600 M0 315 H600 M155 0 V440 M305 0 V440 M455 0 V440" stroke="#C9CCC0" strokeWidth="6" fill="none" />
      <path d="M0 150 H600 M305 0 V440" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="8 10" fill="none" />
      <text x="22" y="143" {...label}>BODAKDEV</text>
      <text x="172" y="143" {...label}>SINDHU BHAVAN RD</text>
      <text x="472" y="308" {...label}>SATELLITE</text>
      <text x="22" y="308" {...label}>SG HIGHWAY</text>
      <text x="172" y="432" {...label}>PRAHLADNAGAR</text>
    </svg>
  );
}
