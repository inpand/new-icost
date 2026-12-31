import React, { useEffect, useState } from 'react';

const statNumberFormat = new Intl.NumberFormat('en-US');

export default function AnimatedStatNumber({ value, suffix = '+' }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(value);
      return;
    }

    const duration = 1300;
    const start = performance.now();
    let frameId;

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frameId = requestAnimationFrame(update);
    }

    setCount(0);
    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return <strong>{statNumberFormat.format(count)}{suffix}</strong>;
}
