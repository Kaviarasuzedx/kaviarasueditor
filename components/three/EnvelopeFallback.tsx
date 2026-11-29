"use client";

import { motion, useTransform, type MotionStyle, type MotionValue } from "framer-motion";
import { useId } from "react";

export function EnvelopeFallback({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const id = useId();
  const lift = useTransform(scrollProgress, (progress) => `${-100 * progress}px`);
  const liftStyle: MotionStyle & { "--envelope-scroll-lift": MotionValue<string> } = { "--envelope-scroll-lift": lift };

  return (
    <motion.svg viewBox="0 0 640 640" className="h-full w-full" style={liftStyle} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#52555a" /><stop offset=".52" stopColor="#2b2e33" /><stop offset="1" stopColor="#16191d" /></linearGradient>
        <linearGradient id={`${id}-letter`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fcf4e4" /><stop offset="1" stopColor="#bcb5a8" /></linearGradient>
        <radialGradient id={`${id}-glow`}><stop stopColor="#ffb800" stopOpacity=".2" /><stop offset="1" stopColor="#ffb800" stopOpacity="0" /></radialGradient>
        <filter id={`${id}-shadow`}><feDropShadow dx="4" dy="24" stdDeviation="20" floodColor="#000" floodOpacity=".55" /></filter>
        <style>{`
          .envelope-fallback-letter { transform: translateY(-42px); animation: envelope-fallback-rise 1.05s cubic-bezier(.22,.75,.25,1) .95s both; }
          .envelope-fallback-flap { transform-box: view-box; transform-origin: 50% 34.375%; transform-style: preserve-3d; transform: perspective(600px) rotateX(170deg); animation: envelope-fallback-open .85s cubic-bezier(.22,.75,.25,1) both; }
          @keyframes envelope-fallback-rise {
            from { opacity: .85; transform: translateY(21px); }
            to { opacity: 1; transform: translateY(calc(-42px + var(--envelope-scroll-lift, 0px))); }
          }
          @keyframes envelope-fallback-open {
            0% { transform: perspective(600px) rotateX(0deg); }
            82% { transform: perspective(600px) rotateX(174deg); }
            100% { transform: perspective(600px) rotateX(170deg); }
          }
          @media (prefers-reduced-motion: reduce) { .envelope-fallback-letter, .envelope-fallback-flap { animation: none; } }
        `}</style>
      </defs>
      <circle cx="320" cy="320" r="260" fill={`url(#${id}-glow)`} />
      <circle cx="320" cy="320" r="250" fill="none" stroke="#ffb800" strokeOpacity=".13" />
      <circle cx="320" cy="320" r="190" fill="none" stroke="#fff" strokeOpacity=".09" strokeDasharray="3 10" />
      <g transform="rotate(-10 320 323)" filter={`url(#${id}-shadow)`}>
        <rect x="124" y="218" width="392" height="241" rx="11" fill={`url(#${id}-body)`} stroke="#73777c" strokeOpacity=".6" strokeWidth="2" />
        <path className="envelope-fallback-flap" d="M126 219l194 154 194-154z" fill="#484a4f" stroke="#66686c" strokeWidth="1.5" />
        <g className="envelope-fallback-letter">
          <rect x="164" y="218" width="312" height="220" rx="7" fill={`url(#${id}-letter)`} />
          <text x="190" y="270" fill="#29271f" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="700" letterSpacing="1.2">KAVIARASU</text>
          <text x="190" y="291" fill="#726b5d" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="600" letterSpacing=".6">VIDEO EDITOR / MOTION DESIGNER</text>
          <path d="M190 303h100" stroke="#c99b37" strokeWidth="2" />
          <text x="190" y="323" fill="#3c392f" fontFamily="Arial, sans-serif" fontSize="11">velmorstudio2025@gmail.com</text>
          <text x="190" y="344" fill="#8c806b" fontFamily="Arial, sans-serif" fontSize="9" letterSpacing=".5">PONDICHERRY, INDIA</text>
        </g>
        <path d="M125 220l194 135-194 102z" fill="#404349" />
        <path d="M515 220L321 355l194 102z" fill="#35383d" />
        <path d="M125 458l194-143 196 143z" fill="#23272d" />
        <g fill="none" strokeLinecap="round" strokeWidth="2" opacity=".24">
          <path d="M169 432l20-3m20-17 14-4m14 30 22-5m28-43 14-4m31 32 21-5m19-38 13-3m12 37 23-4m24 15 13-3" stroke="#85888a" />
          <path d="M184 447l11-2m70-22 9-2m131 17 12-2m43 7 9-2" stroke="#080a0d" />
        </g>
        <circle cx="320" cy="368" r="29" fill="#ffb800" stroke="#fcd66a" strokeWidth="3" />
        <circle cx="320" cy="368" r="17" fill="none" stroke="#2c2410" strokeWidth="3" />
        <path d="M314 367h12m-6-6v13" stroke="#2c2410" strokeWidth="2" />
      </g>
      <g fill="#ffb800" opacity=".6"><circle cx="146" cy="134" r="2.5" /><circle cx="517" cy="490" r="2" /><circle cx="502" cy="170" r="1.5" /></g>
    </motion.svg>
  );
}
