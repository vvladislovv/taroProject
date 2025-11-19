'use client';

import { ReactNode } from 'react';

interface SafeDivProps {
  children: ReactNode;
  className?: string;
  [key: string]: any;
}

/**
 * Обертка для div, которая подавляет предупреждения hydration
 * от расширений браузера (например, Bitdefender добавляет bis_skin_checked)
 */
export default function SafeDiv({ children, className = '', ...props }: SafeDivProps) {
  return (
    <div className={className} suppressHydrationWarning {...props}>
      {children}
    </div>
  );
}

