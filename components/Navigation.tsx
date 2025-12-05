'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { ChartBarIcon, ArrowsRightLeftIcon, BeakerIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';

interface NavigationProps {
  variant?: 'default' | 'minimal' | 'dashboard';
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: ChartBarIcon },
  { href: '/yield', label: 'Yield', icon: CurrencyDollarIcon },
  { href: '/swap', label: 'Swap', icon: ArrowsRightLeftIcon },
  { href: '/liquidity', label: 'Liquidity', icon: BeakerIcon },
];

export function Navigation({ variant = 'default' }: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav className="border-b border-gray-800 bg-surface/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-bg font-bold text-lg">DP</span>
              </div>
              <span className="font-bold text-xl text-gradient">DeFiPulse</span>
            </Link>

            {variant === 'dashboard' && (
              <div className="hidden md:flex items-center gap-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-base ease-expo ${
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex items-center gap-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
