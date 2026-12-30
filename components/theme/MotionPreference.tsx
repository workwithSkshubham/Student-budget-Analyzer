'use client';

import React from 'react';
import { MotionConfig } from 'framer-motion';

/** Makes every framer-motion animation respect the OS "reduce motion" setting. */
export function MotionPreference({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
