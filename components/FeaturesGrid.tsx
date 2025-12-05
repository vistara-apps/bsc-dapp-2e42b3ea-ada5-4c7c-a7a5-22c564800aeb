'use client';

import { 
  CurrencyDollarIcon, 
  ChartBarIcon, 
  ArrowsRightLeftIcon, 
  BeakerIcon,
  BoltIcon,
  ShieldCheckIcon 
} from '@heroicons/react/24/solid';

const features = [
  {
    icon: CurrencyDollarIcon,
    title: 'Automated Yield Aggregation',
    description: 'Deploy funds across BSC protocols for optimal farming strategies with auto-compounding rewards.',
    color: 'from-yellow-500 to-orange-500',
  },
  {
    icon: ChartBarIcon,
    title: 'Cross-Protocol Dashboard',
    description: 'Monitor all DeFi positions across protocols with real-time P&L and impermanent loss tracking.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: ArrowsRightLeftIcon,
    title: 'Gas-Optimized Swapping',
    description: 'Best execution prices with minimal slippage through intelligent DEX aggregation.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: BeakerIcon,
    title: 'Smart Liquidity Provision',
    description: 'Optimal pool selection with automated compounding of LP rewards for maximum returns.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: BoltIcon,
    title: 'Zero Gas Fees',
    description: 'B402 protocol integration eliminates gas costs for all transactions on BSC.',
    color: 'from-amber-500 to-yellow-500',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Secure & Audited',
    description: 'Battle-tested smart contracts with comprehensive security audits and insurance coverage.',
    color: 'from-red-500 to-rose-500',
  },
];

export function FeaturesGrid() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need for <span className="text-gradient">DeFi Success</span>
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Powerful features designed to maximize your returns and simplify portfolio management on BSC.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group bg-surface border border-gray-800 rounded-lg p-6 hover:border-primary/30 transition-all duration-base ease-expo hover:shadow-card"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.color} mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-base">
                  {feature.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
