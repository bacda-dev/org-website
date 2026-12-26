'use client';

import * as React from 'react';
import { useSpecular } from '@/lib/hooks/use-specular';
import { cn } from '@/lib/utils';

/**
 * SpecularSurface — tiny client island that wires `useSpecular` onto an
 * interactive glass element so Server Components can opt into the
 * pointer-following highlight without becoming client components.
 */
export function SpecularSurface({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useSpecular<HTMLDivElement>();
  return (
    <div ref={ref} className={cn('glass-interactive', className)}>
      {children}
    </div>
  );
}
