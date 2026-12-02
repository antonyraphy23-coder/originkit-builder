// The blank draft's canvas illustration: the grey OriginKit flame in a tile, soft rounded rings breathing around it.
const LOGO = '/assets/logo.svg';

export default function BlankArt() {
  return (
    <svg className="ba ba-c" viewBox="0 0 340 220" fill="none" aria-hidden="true">
      {[0, 1, 2, 3].map(i => {
        const s = 92 + i * 34;
        return <rect key={i} className="ba-ring" style={{ animationDelay: `${i * 0.5}s` }} x={170 - s / 2} y={110 - s / 2} width={s} height={s} rx={20 + i * 8} stroke="#FFFFFF" strokeOpacity={0.1 - i * 0.022} />;
      })}
      <rect x="134" y="74" width="72" height="72" rx="18" fill="#252527" stroke="#3A3A3D" />
      <image className="ba-logo" href={LOGO} x="152" y="92" width="36" height="36" />
    </svg>
  );
}
