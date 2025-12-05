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
import { ArrowsUpDownIcon } from '@heroicons/react/24/solid';

const tokens = [
  { value: 'BNB', label: 'BNB', balance: '2.45' },
  { value: 'BUSD', label: 'BUSD', balance: '1,234.56' },
  { value: 'CAKE', label: 'CAKE', balance: '456.78' },
  { value: 'USD1', label: 'USD1', balance: '5,000.00' },
];

export function SwapInterface() {
  const { address, isConnected } = useAccount();
  const { pay } = useB402Payment();
  const [fromToken, setFromToken] = useState('USD1');
  const [toToken, setToToken] = useState('BNB');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [txStatus, setTxStatus] = useState<'idle' | 'pending' | 'confirmed' | 'failed'>('idle');
  const [txHash, setTxHash] = useState('');

  if (!isConnected) {
    return <WalletPrompt />;
  }

  const handleSwap = async () => {
    if (!fromAmount || parseFloat(fromAmount) <= 0) return;

    try {
      setTxStatus('pending');
      const result = await pay({
        amount: fromAmount,
        recipientAddress: '0xa23beff60ad1b91f35e91476475f9e3eba0897d7', // DEX Router
      });
      setTxHash(result.txHash);
      setTxStatus('confirmed');
      setFromAmount('');
      setToAmount('');
    } catch (error) {
      console.error('Swap failed:', error);
      setTxStatus('failed');
    }
  };

  const handleFlipTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  const handleFromAmountChange = (value: string) => {
    setFromAmount(value);
    // Simulate exchange rate calculation
    if (value) {
      const rate = fromToken === 'USD1' && toToken === 'BNB' ? 0.0035 : 285.71;
      setToAmount((parseFloat(value) * rate).toFixed(6));
    } else {
      setToAmount('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Gas-Optimized Swap</h1>
        <p className="text-text-secondary">Best execution prices with zero gas fees</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">From</label>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={fromAmount}
                      onChange={(e) => handleFromAmountChange(e.target.value)}
                    />
                  </div>
                  <Select
                    value={fromToken}
                    onChange={(e) => setFromToken(e.target.value)}
                    options={tokens.filter(t => t.value !== toToken)}
                  />
                </div>
                <div className="mt-2 text-sm text-text-secondary">
                  Balance: {tokens.find(t => t.value === fromToken)?.balance} {fromToken}
                </div>
              </div>

              <div className="flex justify-center">
                <button
                  onClick={handleFlipTokens}
                  className="p-2 bg-surface border border-gray-800 rounded-lg hover:border-primary/50 transition-all duration-base"
                >
                  <ArrowsUpDownIcon className="w-5 h-5 text-text-secondary" />
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">To</label>
                <div className="flex gap-3">
                  <div className="flex-1">
                    <Input
                      type="number"
                      placeholder="0.00"
                      value={toAmount}
                      readOnly
                    />
                  </div>
                  <Select
                    value={toToken}
                    onChange={(e) => setToToken(e.target.value)}
                    options={tokens.filter(t => t.value !== fromToken)}
                  />
                </div>
                <div className="mt-2 text-sm text-text-secondary">
                  Balance: {tokens.find(t => t.value === toToken)?.balance} {toToken}
                </div>
              </div>

              <div className="p-4 bg-surface rounded-lg space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Rate</span>
                  <span>1 {fromToken} = {fromToken === 'USD1' ? '0.0035' : '285.71'} {toToken}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Slippage</span>
                  <span>0.5%</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-secondary">Gas Fee</span>
                  <span className="text-primary font-medium">$0.00 (B402)</span>
                </div>
              </div>

              <Button
                onClick={handleSwap}
                disabled={!fromAmount || parseFloat(fromAmount) <= 0 || txStatus === 'pending'}
                className="w-full"
              >
                {txStatus === 'pending' ? 'Swapping...' : 'Swap Tokens'}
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
        </div>

        <div className="space-y-6">
          <Card>
            <h3 className="text-sm font-medium text-text-secondary mb-4">Swap Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">24h Volume</span>
                <span className="text-sm font-medium">$2.4M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Total Swaps</span>
                <span className="text-sm font-medium">1,234</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-text-secondary">Gas Saved</span>
                <span className="text-sm font-medium text-primary">$8,456</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-medium text-text-secondary mb-4">Recent Swaps</h3>
            <div className="space-y-3">
              {[
                { from: 'USD1', to: 'BNB', amount: '100', time: '2m ago' },
                { from: 'CAKE', to: 'BUSD', amount: '50', time: '5m ago' },
                { from: 'BNB', to: 'USD1', amount: '0.5', time: '12m ago' },
              ].map((swap, i) => (
                <div key={i} className="flex justify-between items-center text-sm">
                  <div>
                    <span className="font-medium">{swap.amount} {swap.from}</span>
                    <span className="text-text-secondary mx-1">→</span>
                    <span className="font-medium">{swap.to}</span>
                  </div>
                  <span className="text-text-secondary text-xs">{swap.time}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
