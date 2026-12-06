interface LotusProps {
  className?: string;
}

const OUTER = 'M0,-12 C11,-26 11,-44 0,-60 C-11,-44 -11,-26 0,-12 Z';
const MID = 'M0,-10 C7,-20 7,-32 0,-44 C-7,-32 -7,-20 0,-10 Z';
const SMALL = 'M0,-6 C4,-12 4,-18 0,-24 C-4,-18 -4,-12 0,-6 Z';

const ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const DOTS = Array.from({ length: 16 }, (_, k) => {
  const a = (k * 22.5 * Math.PI) / 180;
  return { x: +(66 * Math.sin(a)).toFixed(1), y: +(-66 * Math.cos(a)).toFixed(1) };
});

/** Hoa sen nhìn thẳng (mandala), vẽ bằng nét, màu theo currentColor. */
export function LotusMark({ className }: LotusProps) {
  return (
    <svg
      viewBox="-72 -72 144 144"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.15}
      strokeLinejoin="round"
    >
      {ANGLES.map((a) => (
        <path key={`o${a}`} d={OUTER} transform={`rotate(${a})`} />
      ))}
      {ANGLES.map((a) => (
        <path key={`m${a}`} d={MID} transform={`rotate(${a + 22.5})`} />
      ))}
      {ANGLES.map((a) => (
        <path key={`s${a}`} d={SMALL} transform={`rotate(${a})`} />
      ))}
      <circle r={4} />
      {DOTS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={1.4} />
      ))}
    </svg>
  );
}

/** Đường kẻ trang trí: hai vạch mờ với hoa sen ở giữa. */
export function LotusDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-[1200px] items-center gap-4 px-6 py-3 text-[#78350F]"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D9C9AA]" />
      <LotusMark className="h-10 w-10 opacity-60" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D9C9AA]" />
    </div>
  );
}
