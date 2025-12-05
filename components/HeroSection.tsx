'use client';

import Link from 'next/link';
import { ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/solid';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <SparklesIcon className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Zero Gas Fees with B402</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Optimize Your BSC DeFi Yields & Manage All Assets in{' '}
            <span className="text-gradient">One Place</span>
          </h1>

          <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            Automated yield aggregation, cross-protocol portfolio tracking, gas-optimized swaps, 
            and smart liquidity provision—all on Binance Smart Chain.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-bg rounded-lg font-semibold hover:bg-accent transition-all duration-base ease-expo shadow-card hover:shadow-elevated"
            >
              Launch App
              <ArrowRightIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-base ease-expo" />
            </Link>
            
            <Link
              href="/yield"
              className="inline-flex items-center gap-2 px-8 py-4 bg-surface border border-gray-700 text-text-primary rounded-lg font-semibold hover:border-primary/50 transition-all duration-base ease-expo"
            >
              Explore Yields
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            {[
              { label: 'Total Value Locked', value: '$12.5M' },
              { label: 'Active Users', value: '8,432' },
              { label: 'Avg APY', value: '24.8%' },
              { label: 'Gas Saved', value: '$45K' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-text-secondary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
