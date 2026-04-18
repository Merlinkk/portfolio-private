'use client';

import { useEffect, useRef, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';

interface UseTextScrambleOptions {
  delay?: number;
  duration?: number;
  scrambleSpeed?: number;
}

export function useTextScramble(
  text: string,
  active: boolean,
  options: UseTextScrambleOptions = {},
) {
  const { delay = 0, duration = 1200, scrambleSpeed = 40 } = options;

  const [displayed, setDisplayed] = useState('');
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;

    let timeout = setTimeout(() => {
      const runScramble = (timestamp: number) => {
        if (startTimeRef.current === null) startTimeRef.current = timestamp;
        const elapsed = timestamp - startTimeRef.current;

        const progress = Math.min(elapsed / duration, 1);
        const progressCurve = 1 - Math.pow(1 - progress, 3); // ease-out-cubic

        const charsToResolve = Math.floor(progressCurve * text.length);

        let result = '';
        for (let i = 0; i < text.length; i++) {
          if (i < charsToResolve) {
            result += text[i];
          } else if (text[i] === ' ') {
            result += ' ';
          } else {
            result += CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }

        setDisplayed(result);

        if (progress < 1) {
          frameRef.current = requestAnimationFrame(runScramble);
        } else {
          setDisplayed(text);
        }
      };

      frameRef.current = requestAnimationFrame(runScramble);
    }, delay);

    return () => {
      clearTimeout(timeout);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      startTimeRef.current = null;
    };
  }, [active, text, delay, duration, scrambleSpeed]);

  return displayed;
}
