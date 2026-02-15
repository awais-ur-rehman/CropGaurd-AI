'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Camera, Clock, BookOpen } from 'lucide-react';

const NAV_ITEMS = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/scan', icon: Camera, label: 'Scan' },
  { href: '/history', icon: Clock, label: 'History' },
  { href: '/guide', icon: BookOpen, label: 'Guide' },
] as const;

export default function BottomNav() {
  const pathname = usePathname();

  // Hide bottom nav on scan page
  if (pathname.startsWith('/scan')) return null;

  return (
    <nav className="fixed bottom-3 left-4 right-4 z-50 max-w-app mx-auto" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="relative flex items-center justify-around h-[64px] bg-soil-900/90 backdrop-blur-[20px] border border-soil-700/50 rounded-2xl px-2 shadow-2xl">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const isActive = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center justify-center min-w-touch min-h-touch px-4 transition-all duration-200 group"
            >
              <div className={`relative p-1.5 rounded-xl transition-all duration-300 ${isActive ? 'bg-leaf-500/10' : 'bg-transparent'}`}>
                <Icon
                  className={`h-5 w-5 transition-colors duration-200 ${isActive ? 'text-leaf-400' : 'text-soil-400 group-hover:text-soil-200'}`}
                  strokeWidth={isActive ? 2 : 1.75}
                />
              </div>
              <span className={`text-[10px] font-medium mt-1 transition-colors duration-200 ${isActive ? 'text-leaf-400' : 'text-soil-500 group-hover:text-soil-300'}`}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
