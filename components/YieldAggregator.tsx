'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select } from './ui/Select';
import { WalletPrompt } from './WalletPrompt';
import { useB402Payment } from '@/hooks/useB402Payment';
import { TransactionStatus } from './TransactionStatus';
import { CurrencyDollarIcon, ChartBarIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';

const vaults = [
  {
    id: '1',
    name: 'PancakeSwap CAKE-BNB LP',
    protocol: 'PancakeSwap',
    apy: 42.5,
    tvl: '$2.4M',
    risk: 'Medium',
    strategy: 'LP Farming',
  },
  {
    id: '2',
    name: 'Venus BUSD Lending',
    protocol: 'Venus',
    apy: 18.2,
    tvl: '$8.1M',
    risk: 'Low',
    strategy: 'Lending',
  },
  {
    id: '3',
    name: 'Alpaca BNB Leveraged Yield',
    protocol: 'Alpaca Finance',
    apy: 65.8,
    tvl: '$1.2M',
    risk: 'High',
    strategy: 'Leveraged Farming',
  },
  {
    id: '4',
    name: 'Beefy Auto-CAKE',
    protocol: 'Beefy Finance',
    apy: 35.4,
    tvl: '$3.5M',
    risk: 'Low',
    strategy: 'Auto-Compound',
  },
];

export function YieldAggregator() {
  const { address, isConnected } = useAccount();
  const { pay } = useB402Payment();
  const [selectedVault, setSelectedVault] = useState(vaults[0].id);
  const [amount, setAmount] = useState('');
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'confirmed' | 'failed'>('idle');
  const [txHash, setTxHash] = useState('');

  if (!isConnected) {
    return <WalletPrompt />;
  }

  const handleDeposit = async () => {
    if (!amount || parseFloat(amount) <= 0) return;

    try {
      setTxStatus('pending');
      const result = await pay({
        amount: amount,
        recipientAddress: '0xa23beff60ad1b91f35e91476475f9e3eba0897d7', // Vault contract
      });
      setTxHash(result.txHash);
      setTxStatus('confirmed');
      setAmount('');
    } catch (error) {
      console.error('Deposit failed:', error);
      setTxStatus('failed');
    }
  };

  const selectedVaultData = vaults.find(v => v.id === selectedVault);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Automated Yield Aggregation</h1>
        <p className="text-text-secondary">Deploy funds across BSC protocols for optimal returns</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <h2 className="text-xl font-semibold mb-6">Available Vaults</h2>
            <div className="space-y-4">
              {vaults.map((vault) => (
                <div
                  key={vault.id}
                  onClick={() => setSelectedVault(vault.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all duration-base ${
                    selectedVault === vault.id
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold mb-1">{vault.name}</h3>
                      <p className="text-sm text-text-secondary">{vault.protocol}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-success">{vault.apy}%</div>
                      <div className="text-xs text-text-secondary">APY</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <CurrencyDollarIcon className="w-4 h-4 text-text-secondary" />
                      <span className="text-text-secondary">TVL: {vault.tvl}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ChartBarIcon className="w-4 h-4 text-text-secondary" />
                      <span className="text-text-secondary">{vault.strategy}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <ShieldCheckIcon className={`w-4 h-4 ${
                        vault.risk === 'Low' ? 'text-success' :
                        vault.risk === 'Medium' ? 'text-warning' : 'text-danger'
                      }`} />
                      <span className={`${
                        vault.risk === 'Low' ? 'text-success' :
                        vault.risk === 'Medium' ? 'text-warning' : 'text-danger'
                      }`}>{vault.risk} Risk</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <h2 className="text-xl font-semibold mb-6">Deposit</h2>
            
            {selectedVaultData && (
              <div className="mb-6 p-4 bg-surface rounded-lg">
                <div className="text-sm text-text-secondary mb-1">Selected Vault</div>
                <div className="font-semibold">{selectedVaultData.name}</div>
                <div className="text-2xl font-bold text-success mt-2">{selectedVaultData.apy}% APY</div>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Amount (USD1)</label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-primary">Zero Gas Fees</span>
                </div>
                <p className="text-xs text-text-secondary">
                  B402 protocol covers all gas costs for this transaction
                </p>
              </div>

              <Button
                onClick={handleDeposit}
                disabled={!amount || parseFloat(amount) <= 0 || txStatus === 'pending'}
                className="w-full"
              >
                {txStatus === 'pending' ? 'Processing...' : 'Deposit & Start Earning'}
              </Button>

              {txStatus !== 'idle' && (
                <TransactionStatus
                  status={txStatus}
                  txHash={txHash}
                  onClose={() => setTxStatus('idle')}
                />
              )}
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-medium text-text-secondary mb-4">Your Deposits</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Total Deposited</span>
                <span className="text-sm font-medium">$5,432.10</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Total Earned</span>
                <span className="text-sm font-medium text-success">+$234.56</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Avg APY</span>
                <span className="text-sm font-medium text-primary">38.2%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
