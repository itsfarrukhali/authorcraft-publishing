"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description?: string;
}

export default function AnimatedCounter({
  end,
  duration = 2000,
  suffix = "",
  prefix = "",
  label,
  description,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (inView && !hasStarted) {
      setHasStarted(true);
      const startTime = performance.now();

      const update = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * end));

        if (progress < 1) requestAnimationFrame(update);
        else setCount(end);
      };

      requestAnimationFrame(update);
    }
  }, [inView, hasStarted, end, duration]);

  return (
    <div ref={ref} className="text-center p-6">
      <div className="text-4xl md:text-5xl font-serif font-bold mb-2">
        <span className="text-gold">{prefix}</span>
        <span className="gold-gradient-text">{count.toLocaleString()}</span>
        <span className="text-gold">{suffix}</span>
      </div>
      <div className="text-white font-semibold text-lg mb-1">{label}</div>
      {description && (
        <div className="text-text-muted text-sm">{description}</div>
      )}
    </div>
  );
}
