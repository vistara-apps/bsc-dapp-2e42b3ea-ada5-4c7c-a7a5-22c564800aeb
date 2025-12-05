import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-surface/50 backdrop-blur-xl mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-bg font-bold text-lg">DP</span>
              </div>
              <span className="font-bold text-xl text-gradient">DeFiPulse BSC</span>
            </div>
            <p className="text-text-secondary text-sm max-w-md">
              Optimize your BSC DeFi yields and manage all your assets in one place. 
              Automated yield aggregation with zero gas fees using B402.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link href="/dashboard" className="text-text-secondary hover:text-primary text-sm transition-colors">Dashboard</Link></li>
              <li><Link href="/yield" className="text-text-secondary hover:text-primary text-sm transition-colors">Yield Farming</Link></li>
              <li><Link href="/swap" className="text-text-secondary hover:text-primary text-sm transition-colors">Token Swap</Link></li>
              <li><Link href="/liquidity" className="text-text-secondary hover:text-primary text-sm transition-colors">Liquidity</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><a href="https://docs.bnbchain.org" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary text-sm transition-colors">BSC Docs</a></li>
              <li><a href="https://bscscan.com" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary text-sm transition-colors">BSCScan</a></li>
              <li><a href="https://b402.ai" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-primary text-sm transition-colors">B402 Protocol</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-secondary text-sm">
            © 2024 DeFiPulse BSC. Built on Binance Smart Chain.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-text-secondary">Powered by B402 • Zero Gas Fees</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
