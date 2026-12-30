import { useMemo } from 'react';

const HEART_COLORS = [
  '#FF8FB1',
  '#FFA3BE',
  '#F4729A',
  '#FFB7CC',
  '#EC608B',
  '#FFC6D6',
  '#F889AC',
];

function seededRandom(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export default function HeartsBackground() {
  const hearts = useMemo(() => {
    return Array.from({ length: 46 }, (_, i) => {
      const r1 = seededRandom(i + 1);
      const r2 = seededRandom(i + 101);
      const r3 = seededRandom(i + 201);
      const r4 = seededRandom(i + 301);
      const r5 = seededRandom(i + 401);

      const size = Math.round(18 + r1 * 48); // 18px – 66px
      const left = (r2 * 98).toFixed(1);
      const top = (r3 * 98).toFixed(1);
      const rotate = Math.round(-28 + r4 * 56);
      const opacity = (0.22 + r5 * 0.42).toFixed(2);
      const duration = (6 + r1 * 7).toFixed(1);
      const delay = (r3 * -6).toFixed(1);
      const color = HEART_COLORS[i % HEART_COLORS.length];

      return { id: i, size, left, top, rotate, opacity, duration, delay, color };
    });
  }, []);

  return (
    <div className="hearts-bg" aria-hidden="true">
      {hearts.map((heart) => (
        <svg
          key={heart.id}
          className="bg-heart"
          viewBox="0 0 24 24"
          width={heart.size}
          height={heart.size}
          style={{
            left: `${heart.left}%`,
            top: `${heart.top}%`,
            color: heart.color,
            opacity: heart.opacity,
            '--rot': `${heart.rotate}deg`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <path
            fill="currentColor"
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      ))}
    </div>
  );
}
