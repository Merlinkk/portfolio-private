'use client';

import { useEffect } from 'react';

/**
 * SmoothScrollProvider
 *
 * Uses CSS scroll-behavior: smooth via JS override for maximum
 * compatibility across browsers, zero lag, no interpolation.
 * Lenis's lerp model adds perceptible delay even at low duration —
 * native CSS scroll-behavior is faster and more reliable.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    // Force CSS scroll-behavior to be smooth
    // (already set in globals.css, this reinforces it)
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return <>{children}</>;
}