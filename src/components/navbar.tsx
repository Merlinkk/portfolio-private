'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FolderCode, FileText, BookOpen, Sun, Moon } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { useTheme } from '@/components/theme-provider';
import { useIsMobile } from '@/hooks/use-mobile';

export function Navbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const isMobile = useIsMobile();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Projects', href: '/projects', icon: FolderCode },
    { name: 'Experience', href: '/experience', icon: FileText },
    { name: 'Blog', href: '/blog', icon: BookOpen },
  ];

  // Mobile Navigation Bar
  if (isMobile) {
    return (
      <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-2xl md:hidden">
        <div className="bg-muted/80 dark:bg-muted/60 backdrop-blur-xl border border-border/50 rounded-2xl shadow-lg">
          <div className="flex items-center justify-around px-2 py-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center justify-center p-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-primary'
                      : 'text-foreground/70 hover:text-foreground'
                  }`}
                  aria-label={item.name}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </Link>
              );
            })}
            {/* Theme toggle for mobile */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex items-center justify-center p-2 rounded-lg transition-all duration-200 text-foreground/70 hover:text-foreground"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5" strokeWidth={2} />
              ) : (
                <Moon className="h-5 w-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </nav>
    );
  }

  // Desktop Navigation Bar
  return (
    <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-4xl hidden md:block">
      <div className="bg-background/20 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/10">
        <div className="px-6 py-3">
          <div className="flex items-center justify-between h-12">
            {/* Navigation Links */}
            <div className="flex items-center space-x-8">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-2 text-sm font-medium transition-all duration-200 rounded-lg backdrop-blur-sm ${
                      isActive
                        ? 'text-foreground bg-white/10'
                        : 'text-foreground/80 hover:text-foreground hover:bg-white/10'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            {/* Theme toggle */}
            <ThemeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
