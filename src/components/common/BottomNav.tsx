'use client';

import { Home, Star, History, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function BottomNav() {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { icon: Home, label: 'Главная', href: '/' },
    { icon: Star, label: 'Гороскоп', href: '/horoscope' },
    { icon: History, label: 'История', href: '/history' },
    { icon: Settings, label: 'Настройки', href: '/settings' },
  ];

  return (
    <>
      {/* iOS 26 Style Glass Navigation */}
      <div 
        className={`
          fixed bottom-0 left-0 right-0
          backdrop-blur-2xl
          border-t border-white/10
          transition-all duration-300 ease-out
          ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}
          z-50
          safe-area-inset-bottom
        `}
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        }}
        suppressHydrationWarning
      >
        <div className="flex items-center justify-around px-2 py-2 max-w-md mx-auto">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <Link 
                key={item.href}
                href={item.href}
                className={`
                  flex flex-col items-center justify-center
                  flex-1 min-w-0
                  py-2 px-3 rounded-xl
                  transition-all duration-200 ease-out
                  active:scale-95
                  ${isActive ? 'bg-white/10' : ''}
                `}
                suppressHydrationWarning
              >
                <div className={`
                  mb-1 transition-colors duration-200
                  ${isActive ? 'text-white' : 'text-white/60'}
                `}>
                  <item.icon className="w-6 h-6" />
                </div>
                
                <span className={`
                  text-[11px] font-medium transition-colors duration-200
                  ${isActive ? 'text-white' : 'text-white/60'}
                `}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Safe area spacer */}
      <div className="h-20 safe-area-inset-bottom"></div>
    </>
  );
}
