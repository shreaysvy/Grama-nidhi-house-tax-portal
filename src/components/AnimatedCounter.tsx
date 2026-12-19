import React, { useEffect, useState } from 'react';
import { useSpring } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  formatter?: (val: number) => string;
  decimals?: number;
  className?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  formatter,
  decimals = 0,
  className = '',
}) => {
  const spring = useSpring(value, { stiffness: 120, damping: 22, mass: 0.8 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsubscribe = spring.on('change', (latest) => {
      setDisplay(latest);
    });
    return () => unsubscribe();
  }, [spring]);

  const formatted = formatter
    ? formatter(decimals > 0 ? Number(display.toFixed(decimals)) : Math.round(display))
    : decimals > 0
    ? display.toFixed(decimals)
    : Math.round(display).toLocaleString('en-IN');

  return <span className={`tabular-nums ${className}`}>{formatted}</span>;
};
