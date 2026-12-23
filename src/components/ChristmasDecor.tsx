import React from 'react';

interface SnowflakeSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  variant: 'dot' | 'crystal';
}

const SNOWFLAKES: SnowflakeSpec[] = [
  { left: '3%', size: 11, duration: '13s', delay: '-2s', drift: '18px', opacity: 0.72, variant: 'crystal' },
  { left: '7%', size: 5, duration: '10s', delay: '-6s', drift: '-14px', opacity: 0.65, variant: 'dot' },
  { left: '12%', size: 9, duration: '15s', delay: '-9s', drift: '22px', opacity: 0.62, variant: 'crystal' },
  { left: '17%', size: 4, duration: '11s', delay: '-1s', drift: '-10px', opacity: 0.58, variant: 'dot' },
  { left: '22%', size: 12, duration: '16s', delay: '-7s', drift: '24px', opacity: 0.68, variant: 'crystal' },
  { left: '27%', size: 5, duration: '12s', delay: '-4s', drift: '-18px', opacity: 0.6, variant: 'dot' },
  { left: '33%', size: 8, duration: '14s', delay: '-11s', drift: '16px', opacity: 0.65, variant: 'crystal' },
  { left: '38%', size: 4, duration: '9.5s', delay: '-3s', drift: '-12px', opacity: 0.56, variant: 'dot' },
  { left: '44%', size: 10, duration: '17s', delay: '-8s', drift: '20px', opacity: 0.66, variant: 'crystal' },
  { left: '49%', size: 5, duration: '11.5s', delay: '-5s', drift: '-16px', opacity: 0.6, variant: 'dot' },
  { left: '54%', size: 13, duration: '15.5s', delay: '-12s', drift: '22px', opacity: 0.7, variant: 'crystal' },
  { left: '59%', size: 4, duration: '10.5s', delay: '-2.5s', drift: '-14px', opacity: 0.58, variant: 'dot' },
  { left: '64%', size: 9, duration: '13.5s', delay: '-10s', drift: '18px', opacity: 0.64, variant: 'crystal' },
  { left: '69%', size: 5, duration: '12.5s', delay: '-6.5s', drift: '-20px', opacity: 0.62, variant: 'dot' },
  { left: '74%', size: 11, duration: '16.5s', delay: '-1.5s', drift: '15px', opacity: 0.7, variant: 'crystal' },
  { left: '79%', size: 4, duration: '10.2s', delay: '-7.5s', drift: '-12px', opacity: 0.56, variant: 'dot' },
  { left: '84%', size: 10, duration: '14.5s', delay: '-4.5s', drift: '20px', opacity: 0.66, variant: 'crystal' },
  { left: '89%', size: 5, duration: '11.8s', delay: '-8.5s', drift: '-16px', opacity: 0.6, variant: 'dot' },
  { left: '93%', size: 12, duration: '15.2s', delay: '-3.5s', drift: '14px', opacity: 0.68, variant: 'crystal' },
  { left: '97%', size: 4, duration: '9.8s', delay: '-5.8s', drift: '-14px', opacity: 0.58, variant: 'dot' },
  { left: '15%', size: 6, duration: '18s', delay: '-13s', drift: '26px', opacity: 0.55, variant: 'dot' },
  { left: '41%', size: 6, duration: '19s', delay: '-15s', drift: '-22px', opacity: 0.52, variant: 'dot' },
  { left: '62%', size: 7, duration: '17.5s', delay: '-14s', drift: '24px', opacity: 0.54, variant: 'crystal' },
  { left: '82%', size: 6, duration: '18.5s', delay: '-11.5s', drift: '-24px', opacity: 0.55, variant: 'dot' },
  { left: '29%', size: 7, duration: '16.8s', delay: '-9.5s', drift: '18px', opacity: 0.58, variant: 'crystal' },
  { left: '72%', size: 8, duration: '14.2s', delay: '-3.8s', drift: '-18px', opacity: 0.6, variant: 'crystal' },
];

export const SnowfallOverlay: React.FC = () => (
  <div
    aria-hidden="true"
    className="christmas-snow-layer pointer-events-none fixed inset-0 z-[35] overflow-hidden"
  >
    {SNOWFLAKES.map((flake, idx) => (
      <span
        key={idx}
        className="christmas-snowflake absolute -top-6 select-none"
        style={
          {
            left: flake.left,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            '--snow-drift': flake.drift,
            '--snow-opacity': flake.opacity,
          } as React.CSSProperties
        }
      >
        {flake.variant === 'crystal' ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-full h-full text-sky-400/75 dark:text-white/90 drop-shadow-[0_0_2px_rgba(255,255,255,0.65)]"
          >
            <path
              d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <span className="block w-full h-full rounded-full bg-sky-300/80 dark:bg-white/90 shadow-[0_0_4px_rgba(255,255,255,0.7)]" />
        )}
      </span>
    ))}
  </div>
);

const BULB_COLORS = [
  '#EF4444', // warm red
  '#FACC15', // gold
  '#22C55E', // pine green
  '#38BDF8', // ice blue
  '#F97316', // warm amber
  '#E879F9', // festive berry
];

interface ChristmasLightsProps {
  count?: number;
  className?: string;
}

export const ChristmasLights: React.FC<ChristmasLightsProps> = ({
  count = 16,
  className = '',
}) => {
  const glowId = `xmas-bulb-glow-${React.useId().replace(/:/g, '')}`;
  const viewWidth = 1000;
  const viewHeight = 28;
  const swags = 3;
  const segWidth = viewWidth / swags;

  const cordPath = Array.from({ length: swags })
    .map((_, i) => {
      const startX = i * segWidth;
      const midX = startX + segWidth / 2;
      const endX = startX + segWidth;
      return `${i === 0 ? `M ${startX} 3` : ''} Q ${midX} 18 ${endX} 3`;
    })
    .join(' ');

  const bulbs = Array.from({ length: count }).map((_, i) => {
    const t = (i + 0.5) / count;
    const x = t * viewWidth;
    const localT = (t * swags) % 1;
    // Quadratic Bezier y at localT for P0=(0,3), P1=(0.5,18), P2=(1,3)
    const y = 3 + 30 * localT * (1 - localT);
    const color = BULB_COLORS[i % BULB_COLORS.length];
    return { x, y, color, delay: `${((i * 0.37) % 2.4).toFixed(2)}s`, duration: `${(1.8 + (i % 4) * 0.45).toFixed(2)}s` };
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible ${className}`}
    >
      <svg
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        preserveAspectRatio="none"
        className="w-full h-6 sm:h-7 overflow-visible"
      >
        <defs>
          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="2.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={cordPath}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-neutral-700/65 dark:text-neutral-300/50"
        />

        {bulbs.map((bulb, idx) => (
          <g
            key={idx}
            className="christmas-bulb"
            style={{
              animationDelay: bulb.delay,
              animationDuration: bulb.duration,
            }}
          >
            <rect
              x={bulb.x - 2.2}
              y={bulb.y - 1}
              width="4.4"
              height="4.2"
              rx="1"
              className="fill-neutral-700 dark:fill-neutral-300"
            />
            <ellipse
              cx={bulb.x}
              cy={bulb.y + 6.5}
              rx="3.6"
              ry="5"
              fill={bulb.color}
              filter={`url(#${glowId})`}
            />
            <ellipse
              cx={bulb.x - 1.1}
              cy={bulb.y + 5}
              rx="1"
              ry="1.8"
              fill="#FFFFFF"
              fillOpacity="0.65"
            />
          </g>
        ))}
      </svg>
    </div>
  );
};

interface ChristmasTreeProps {
  className?: string;
}

export const ChristmasTree: React.FC<ChristmasTreeProps> = ({ className = 'w-10 h-12' }) => (
  <svg
    viewBox="0 0 64 80"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none shrink-0 ${className}`}
  >
    {/* Tree trunk */}
    <rect x="27" y="64" width="10" height="12" rx="2" fill="#7C4A26" />
    {/* Soft snow base */}
    <ellipse cx="32" cy="76" rx="18" ry="3.2" className="fill-sky-200/70 dark:fill-white/75" />

    {/* Layered pine branches */}
    <path d="M32 24 L8 66 L56 66 Z" fill="#166534" />
    <path d="M32 16 L13 48 L51 48 Z" fill="#15803D" />
    <path d="M32 10 L18 32 L46 32 Z" fill="#22C55E" />

    {/* Light garland */}
    <path
      d="M21 31 Q32 37 43 31"
      stroke="#FDE68A"
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M15 47 Q32 55 49 47"
      stroke="#FDE68A"
      strokeWidth="1.5"
      strokeLinecap="round"
      fill="none"
    />

    {/* Twinkling ornaments */}
    <circle cx="26" cy="28" r="2.2" fill="#EF4444" className="christmas-bulb" style={{ animationDelay: '0.1s' }} />
    <circle cx="38" cy="30" r="2" fill="#FACC15" className="christmas-bulb" style={{ animationDelay: '0.8s' }} />
    <circle cx="22" cy="44" r="2.5" fill="#38BDF8" className="christmas-bulb" style={{ animationDelay: '0.4s' }} />
    <circle cx="33" cy="42" r="2.3" fill="#EF4444" className="christmas-bulb" style={{ animationDelay: '1.2s' }} />
    <circle cx="43" cy="45" r="2.2" fill="#FACC15" className="christmas-bulb" style={{ animationDelay: '0.6s' }} />
    <circle cx="19" cy="60" r="2.6" fill="#FACC15" className="christmas-bulb" style={{ animationDelay: '1.0s' }} />
    <circle cx="31" cy="58" r="2.4" fill="#E879F9" className="christmas-bulb" style={{ animationDelay: '0.2s' }} />
    <circle cx="44" cy="59" r="2.6" fill="#EF4444" className="christmas-bulb" style={{ animationDelay: '1.4s' }} />

    {/* Star topper */}
    <path
      d="M32 2 L34.2 7.2 L39.8 7.6 L35.5 11.2 L36.8 16.6 L32 13.7 L27.2 16.6 L28.5 11.2 L24.2 7.6 L29.8 7.2 Z"
      fill="#FACC15"
      className="christmas-star"
    />
  </svg>
);
