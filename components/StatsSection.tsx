'use client';

import { CurrencyDollarIcon, UserGroupIcon, ChartBarIcon, BoltIcon } from '@heroicons/react/24/solid';

const stats = [
  {
    icon: CurrencyDollarIcon,
    label: 'Total Value Locked',
    value: '$12,543,892',
    change: '+12.5%',
    positive: true,
  },
  {
    icon: UserGroupIcon,
    label: 'Active Users',
    value: '8,432',
    change: '+8.2%',
    positive: true,
  },
  {
    icon: ChartBarIcon,
    label: 'Average APY',
    value: '24.8%',
    change: '+3.1%',
    positive: true,
  },
  {
    icon: BoltIcon,
    label: 'Gas Fees Saved',
    value: '$45,231',
    change: '+156%',
    positive: true,
  },
];

export function StatsSection() {
  return (
    <section className="py-12 border-y border-gray-800 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-surface border border-gray-800 rounded-lg p-6 hover:border-primary/30 transition-all duration-base ease-expo"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className={`text-xs font-medium px-2 py-1 rounded ${
                    stat.positive ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-text-secondary">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
