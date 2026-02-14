// src/components/common/ui/CountUp.jsx
import { useEffect, useState } from "react";

export default function CountUp({
  to,
  from = 0,
  duration = 1.2,
  delay = 0.15,
  className = "",
  separator = "",
  startWhen = true,
}) {
  const [displayValue, setDisplayValue] = useState(from);

  useEffect(() => {
    if (!startWhen || to === from) {
      setDisplayValue(to);
      return;
    }

    let startTimestamp;
    let animationFrameId;

    const animate = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;

      const elapsed = timestamp - startTimestamp;
      const effectiveElapsed = elapsed - delay * 1000;

      if (effectiveElapsed < 0) {
        animationFrameId = requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min(1, effectiveElapsed / (duration * 1000));
      const current = from + (to - from) * progress;

      setDisplayValue(Math.floor(current)); // dùng floor để đếm nguyên, mượt hơn

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    // Bắt đầu sau delay
    const timeoutId = setTimeout(() => {
      animationFrameId = requestAnimationFrame(animate);
    }, delay * 1000);

    return () => {
      clearTimeout(timeoutId);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [from, to, duration, delay, startWhen]);

  // Format số (hỗ trợ separator nếu cần sau này)
  const formatted = separator
    ? displayValue.toLocaleString("en-US").replace(/,/g, separator)
    : displayValue.toString();

  return <span className={className}>{formatted}</span>;
}