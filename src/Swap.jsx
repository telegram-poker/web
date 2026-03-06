import React from 'react';
import Nav from './components/Nav';

/**
 * AK Poker Project & Dividends Page
 * Replicated using Tailwind 4.0 based on the provided "Project" screenshots.
 */
export default function ProjectPage() {
  return (
    <div className="min-h-screen bg-[#070b10] text-white selection:bg-green-500/30">
      <Nav />

      {/* --- OVERVIEW & STATS SECTION --- */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-16 items-start">
        
        {/* Left: Stats Column */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold border-l-4 border-green-400 pl-4">Total Dividends</h2>
          
          <div className="grid grid-cols-1 gap-y-6">
            {[
              { label: "Total No. of Dividends", value: "-" },
              { label: "Current Shareholders", value: "-" },
              { label: "No. of Recipients", value: "-" },
              { label: "30-Day Dividend Amount (USDT)", value: "-", isCrypto: true },
              { label: "Avg. / Shareholder (USDT)", value: "-", isCrypto: true },
              { label: "Max. / Shareholder (USDT)", value: "-", isCrypto: true },
            ].map((stat, i) => (
              <div key={i} className="border-b border-gray-800 pb-4 flex justify-between items-end">
                <span className="text-gray-400 text-sm font-medium uppercase tracking-wider">{stat.label}</span>
                <div className="flex items-center gap-2 text-xl font-mono">
                  {stat.isCrypto && <span className="text-green-400 text-xs bg-green-400/10 px-1.5 rounded">T</span>}
                  <span>{stat.value}</span>
                </div>
              </div>
            ))}
          </div>

          <a href="/dividend-records" className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors font-medium">
            Dividend Records <span className="ml-2">→</span>
          </a>
        </div>

        {/* Right: Intro Text */}
        <div className="space-y-6 text-gray-300 leading-relaxed">
          <h2 className="text-3xl font-bold text-white">Introduction</h2>
          <p>
            The AK Poker team consists of dedicated Texas Hold'em enthusiasts who bring extensive experience in both online and offline No-Limit Hold'em poker tournaments to the platform.
          </p>
          <p>
            The AK Poker platform has heavily invested in the premium domain <span className="text-white font-bold italic">ak.com</span>, which represents the strength of potent starting hands in poker and signifies our determination to create an exceptional Texas Hold'em game!
          </p>
          <p>
            We extend an invitation to all users to become platform shareholders. Through the issuance of <span className="text-green-400">AK Tokens</span>, shareholders participating in token-staking can transparently share in all platform profits, encompassing revenues from item sales, cash game commissions, and tournament prize pool earnings.
          </p>
          
          <div className="pt-6 flex justify-center">
            <div className="relative group">
               <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-800 rounded-2xl blur opacity-20 group-hover:opacity-40 transition"></div>
               <img 
                 src="https://placehold.co/300x200/0b1220/5eead4?text=AK+Cards+Visual" 
                 alt="AK cards" 
                 className="relative rounded-2xl border border-gray-800 w-72"
               />
            </div>
          </div>
        </div>
      </div>

      {/* --- TOKENOMICS SECTION --- */}
      <section className="bg-[#0a0f18] py-24 border-y border-gray-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          
          {/* Donut Chart Mockup */}
          <div className="relative flex flex-col items-center">
            <div className="w-80 h-80 rounded-full border-[16px] border-gray-800 flex items-center justify-center relative">
              {/* Inner Label */}
              <div className="text-center">
                <div className="text-4xl font-black text-white">300,000,000</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">AK Token Issuance</div>
              </div>
              
              {/* Decorative Segments (Visual representation) */}
              <div className="absolute inset-0 rounded-full border-[16px] border-t-purple-500 border-r-transparent border-b-transparent border-l-transparent -rotate-45"></div>
              <div className="absolute inset-0 rounded-full border-[16px] border-t-green-500 border-r-transparent border-b-transparent border-l-transparent rotate-45"></div>
            </div>

            {/* Legend Grid */}
            <div className="mt-12 w-full max-w-sm grid grid-cols-1 gap-3">
              {[
                { label: "Seed Round", val: "60,000,000", color: "bg-purple-500" },
                { label: "Early Public Sale", val: "40,000,000", color: "bg-green-500" },
                { label: "Team DAO", val: "40,000,000", color: "bg-yellow-500" },
                { label: "AK DAO", val: "60,000,000", color: "bg-red-500" },
                { label: "Project dev", val: "100,000,000", color: "bg-blue-500" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${item.color}`}></span>
                    <span className="text-gray-400">{item.label}</span>
                  </div>
                  <span className="font-mono text-gray-200">{item.val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Token Text Content */}
          <div className="space-y-8">
            <h2 className="text-4xl font-bold italic">AK Token Issuance</h2>
            <div className="space-y-4 text-gray-400 text-sm leading-relaxed">
              <p>
                The total supply of AK Token is <span className="text-white">1,000,000,000</span> tokens, which will be issued once on Ethereum and will bridge 200,000,000 tokens to Arbitrum One.
              </p>
              <p>
                Initial circulation will be <span className="text-white">300,000,000</span> tokens. Among these, 20% will be raised in seed round, 13.3% freely exchangeable on the website, and 33.3% used for project development including R&D, operations, and marketing.
              </p>
              <p>
                Tokens can be swapped directly with an initial price of <span className="text-green-400">0.05 USDT</span>. Check the swap page for further details.
              </p>
            </div>
            <button className="px-8 py-3 bg-transparent border border-green-400 text-green-400 rounded-xl font-bold hover:bg-green-400 hover:text-black transition-all">
              Swap Now {'>'} 
            </button>
          </div>
        </div>
      </section>

      {/* --- PROFIT SHARING DETAILS --- */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="space-y-16">
          
          <div className="max-w-3xl space-y-6">
            <h2 className="text-3xl font-bold">Become a shareholder and participate in profit sharing</h2>
            <p className="text-gray-400 leading-relaxed">
              By staking AK Tokens on the official website, you can participate in profit sharing. Regular staking increases your generator level, which enhances the mining machine's power and results in more frequent and larger profit distributions per cycle.
            </p>
            <button className="px-8 py-3 bg-gray-800 text-gray-500 rounded-xl cursor-not-allowed font-medium">
              Stake Now (Coming Soon)
            </button>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-2 gap-x-20 gap-y-12">
            
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-green-400">Profit Sharing Overview</h3>
              <ul className="space-y-3 text-sm text-gray-400 list-disc pl-5">
                <li>AK Poker will distribute 100% of its profits as dividends.</li>
                <li>Revenue comes from cash game rake, in-game consumption, and tournament prize pools.</li>
                <li>Profit is calculated after subtracting operating costs and burn amounts.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-green-400">Profit Sharing Schedule</h3>
              <ul className="space-y-3 text-sm text-gray-400 list-disc pl-5">
                <li>Cycle triggers when revenue reaches 100,000 USD.</li>
                <li>Distribution could be daily or occur every few days depending on volume.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-green-400">Profit Sharing Method</h3>
              <ul className="space-y-3 text-sm text-gray-400 list-disc pl-5">
                <li>Supports staking on Ethereum and Arbitrum One.</li>
                <li>Separate dividend contracts on each chain.</li>
                <li>Dividends must be actively claimed by users.</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-green-400">Eligibility & Examples</h3>
              <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-4">
                <p className="text-sm text-gray-400">
                  Calculated by on-chain contracts according to mining power proportions.
                </p>
                <p className="text-xs font-mono text-gray-500 leading-relaxed">
                  Example: If the ETH pool has 10,000 USDT and your mining power is 1%, you receive 100 USDT automatically allocated.
                </p>
              </div>
            </div>

          </div>

          {/* Final Purchase Section */}
          <div className="pt-12 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="max-w-2xl">
              <h3 className="text-2xl font-bold mb-4">Purchase AK Token</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                The official website supports mainstream cryptocurrencies like USDT, USDC, BTC, and ETH for purchasing. 
                Trading pools will also be created on DEXs like Uniswap for convenience.
              </p>
            </div>
            <button className="whitespace-nowrap px-10 py-4 bg-green-500 text-black font-black rounded-2xl hover:scale-105 transition-transform">
              Buy AK Token {'>'} 
            </button>
          </div>

        </div>
      </section>

      {/* Footer minimal */}
      <footer className="py-12 text-center text-gray-700 text-xs border-t border-gray-900/50">
        <p>© 2026 AK POKER | DECENTRALIZED TEXAS HOLD'EM ECOLOGY</p>
      </footer>
    </div>
  );
}
