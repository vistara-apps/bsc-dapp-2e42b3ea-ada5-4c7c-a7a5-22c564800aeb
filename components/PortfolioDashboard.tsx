'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Card } from './ui/Card';
import { PortfolioChart } from './PortfolioChart';
import { AssetTable } from './AssetTable';
import { PositionsTable } from './PositionsTable';
import { WalletPrompt } from './WalletPrompt';

export function PortfolioDashboard() {
  const { address, isConnected } = useAccount();
  const [timeframe, setTimeframe] = useState<'24h' | '7d' | '30d' | '1y'>('7d');

  if (!isConnected) {
    return <WalletPrompt />;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Portfolio Dashboard</h1>
        <p className="text-text-secondary">Track and manage all your BSC DeFi positions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Portfolio Value</h2>
            <div className="flex gap-2">
              {(['24h', '7d', '30d', '1y'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded text-sm font-medium transition-all duration-base ${
                    timeframe === tf
                      ? 'bg-primary text-bg'
                      : 'bg-surface text-text-secondary hover:text-text-primary'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <PortfolioChart timeframe={timeframe} />
        </Card>

        <div className="space-y-6">
          <Card>
            <h3 className="text-sm font-medium text-text-secondary mb-4">Total Value</h3>
            <div className="text-3xl font-bold mb-2">$24,582.45</div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-success">+$1,234.56</span>
              <span className="text-text-secondary">(+5.29%)</span>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-medium text-text-secondary mb-4">24h Performance</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Yield Earned</span>
                <span className="text-sm font-medium text-success">+$45.23</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Trading P&L</span>
                <span className="text-sm font-medium text-success">+$12.89</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Gas Saved</span>
                <span className="text-sm font-medium text-primary">$8.45</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-medium text-text-secondary mb-4">Asset Distribution</h3>
            <div className="space-y-3">
              {[
                { name: 'BNB', percentage: 35, color: 'bg-yellow-500' },
                { name: 'BUSD', percentage: 28, color: 'bg-green-500' },
                { name: 'CAKE', percentage: 22, color: 'bg-purple-500' },
                { name: 'Others', percentage: 15, color: 'bg-blue-500' },
              ].map((asset) => (
                <div key={asset.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-text-secondary">{asset.name}</span>
                    <span className="font-medium">{asset.percentage}%</span>
                  </div>
                  <div className="h-2 bg-surface rounded-full overflow-hidden">
                    <div
                      className={`h-full ${asset.color} transition-all duration-slow ease-expo`}
                      style={{ width: `${asset.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-6">Assets</h2>
          <AssetTable />
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-6">Active Positions</h2>
          <PositionsTable />
        </Card>
      </div>
    </div>
  );
}
