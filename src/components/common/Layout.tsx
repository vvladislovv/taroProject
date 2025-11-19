'use client';

import BottomNav from './BottomNav';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900/50 to-slate-900" suppressHydrationWarning>
      {/* Main Content */}
      <div className="pb-20" suppressHydrationWarning>
        {children}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}