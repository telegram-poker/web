import Nav from './components/Nav'

export default function Project() {
  return (
    <div className="min-h-screen bg-[#070b10] text-white relative overflow-x-hidden">
      <Nav />

      {/* overview grid */}
      <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12">
        {/* left stats column */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Total Dividends</h2>
          <ul className="text-sm space-y-4">
            <li>
              <div className="font-medium">Total No. of Dividends</div>
              <div className="text-gray-400">-</div>
            </li>
            <li>
              <div className="font-medium">Current Shareholders</div>
              <div className="text-gray-400">-</div>
            </li>
            <li>
              <div className="font-medium">No. of Recipients</div>
              <div className="text-gray-400">-</div>
            </li>
            <li>
              <div className="font-medium">30-Day Dividend Amount (USDT)</div>
              <div className="flex items-center gap-1 text-gray-400">
                <span className="text-green-400">T</span>-
              </div>
            </li>
            <li>
              <div className="font-medium">Avg. / Shareholder (USDT)</div>
              <div className="flex items-center gap-1 text-gray-400">
                <span className="text-green-400">T</span>-
              </div>
            </li>
            <li>
              <div className="font-medium">Max. / Shareholder (USDT)</div>
              <div className="flex items-center gap-1 text-gray-400">
                <span className="text-green-400">T</span>-
              </div>
            </li>
          </ul>
          <a href="/dividends" className="inline-block mt-6 text-green-400 hover:underline">
            Dividend Records &gt;
          </a>
        </div>

        {/* right intro column */}
        <div className="prose prose-invert max-w-none">
          <h2>Introduction</h2>
          <p>
            The AK Poker team consists of dedicated Texas Hold'em enthusiasts who bring extensive experience in both online and offline No-Limit Hold'em poker tournaments to the platform.
          </p>
          <p>
            The AK Poker platform has heavily invested in the premium domain ak.com, which represents the strength of potent starting hands in poker and signifies our determination to create an exceptional Texas Hold'em game!
          </p>
          <p>
            We extend an invitation to all users to become platform shareholders, actively engaging in platform governance to collaboratively drive its development. Through the issuance of AK Tokens, shareholders participating in token-staking can transparently share in all platform profits, encompassing revenues from item sales, cash game commissions, private game expenses, and tournament prize pool earnings. To enhance transparency further, the team has opted to make core operational data accessible to all shareholders, encompassing platform profit data and game statistics.
          </p>
          <p>
            Notably, AK Poker stands as the world's first poker platform deeply integrated with Web 3. Beyond token issuance and dividends, our platform is set to revolutionize payment & settlement processes and ensure fair shuffling—a groundbreaking approach in the industry.
          </p>
          <div className="mt-8 flex justify-center">
            <img
              src="https://placehold.co/240x160/0b1220/ffffff?text=AK+Cards"
              alt="AK cards"
              className="w-60 h-auto"
            />
          </div>
        </div>
      </div>

      {/* AK Token Issuance section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="w-72 h-72 rounded-full border-8 border-gray-700 flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold">300,000,000</div>
                <div className="text-sm">AK Token Issuance</div>
              </div>
            </div>
            {/* legend */}
            <ul className="mt-6 space-y-2 text-sm">
              <li><span className="inline-block w-3 h-3 bg-purple-500 mr-2 rounded-full"></span>Seed Round <span className="float-right">60,000,000</span></li>
              <li><span className="inline-block w-3 h-3 bg-green-500 mr-2 rounded-full"></span>Early Public Sale <span className="float-right">40,000,000</span></li>
              <li><span className="inline-block w-3 h-3 bg-yellow-500 mr-2 rounded-full"></span>Team DAO <span className="float-right">40,000,000</span></li>
              <li><span className="inline-block w-3 h-3 bg-red-500 mr-2 rounded-full"></span>AK DAO <span className="float-right">60,000,000</span></li>
              <li><span className="inline-block w-3 h-3 bg-blue-500 mr-2 rounded-full"></span>Project dev <span className="float-right">100,000,000</span></li>
            </ul>
          </div>
          <div className="prose prose-invert">
            <h2>AK Token Issuance</h2>
            <p>
              The total supply of AK Token is 1,000,000,000 tokens, which will be issued once on Ethereum and will bridge 200,000,000 tokens to Arbitrum One.
            </p>
            <p>
              After issuance, 700,000,000 tokens will be directly locked by the contract, and the initial circulation will be 300,000,000 tokens. Among these, 20% (60,000,000 tokens) will be raised seed round. 13.3%, or 40,000,000 tokens, will be freely exchangeable on the official website, 13.3%, or 40,000,000 tokens, will be used for team incentives, 33.3%, or 100,000,000 tokens, will be used for project development including R&D, operations, marketing, partnerships, and events, and 20%, or 60,000,000 tokens, will be governed by AK DAO for community governance.
            </p>
            <p>
              Tokens available on the website can be swapped directly with an initial price of 0.05 USDT. Please check the swap page on the official website for details. The only way to obtain AK Token in the earliest stages of the project is through swapping on the official website.
            </p>
            <button className="mt-6 px-6 py-3 rounded-lg border border-green-400 text-green-400 hover:bg-green-500 hover:text-[#04130d] transition">
              Swap Now &gt;
            </button>
          </div>
        </div>
      </section>

      {/* Profit sharing and purchase info */}
      <section className="py-20 px-4 bg-[#05080d]">
        <div className="max-w-7xl mx-auto prose prose-invert">
          <h2>Become a shareholder and participate in profit sharing</h2>
          <p>
            By staking AK Tokens on the official website, you can participate in profit sharing. Regular staking increases your generator level, which enhances the mining machine's power and results in more frequent and larger profit distributions per cycle.
          </p>
          <p>
            We adhere to a strict policy of not accessing user funds. Your AK Tokens will be staked in a blockchain smart contract, not stored on AK's centralized platform. You can freely redeem them at any time. The staking contract is open-source, reviewed by professional security agencies, and available for independent user review.
          </p>
          <div className="mt-6">
            <button className="px-6 py-3 rounded-lg bg-gray-700 text-gray-400 cursor-not-allowed" disabled>
              Stake Now &gt;
            </button>
          </div>

          <h3 className="mt-12">Profit Sharing Overview</h3>
          <ul className="list-disc ml-8">
            <li>From the official launch of the platform, AK Poker will distribute 100% of its profits as dividends.</li>
            <li>Revenue will come from cash game rake, in-game consumption, tournament prize pools, and other sources.</li>
            <li>Profit is calculated after subtracting platform operating costs and amounts used for repurchase and burning.</li>
          </ul>

          <h3>Profit Sharing Schedule</h3>
          <ul className="list-disc ml-8">
            <li>The dividend distribution cycle is based on the platform's revenue. When the revenue reaches 100,000 USD, the funds will be scheduled for distribution.</li>
            <li>The dividend cycle could be daily or occur every few days.</li>
          </ul>

          <h3>Profit Sharing Method</h3>
          <ul className="list-disc ml-8">
            <li>The AK platform supports staking on Ethereum and Arbitrum One, with separate dividend contracts on each chain.</li>
            <li>Earnings are allocated to dividend pools on each chain based on their mining power ratio, with dividends automatically distributed based on each user's mining power ratio.</li>
            <li>Users need to actively claim their dividends.</li>
          </ul>

          <h3>Profit Sharing Eligibility</h3>
          <p>
            Dividends are calculated and distributed by the on-chain contract according to mining power proportions. When funds are added to the dividend pools on both chains, they are promptly allocated to each staked address.
          </p>
          <p>
            Example:<br />
            If the Ethereum dividend pool has 10,000 USDT and 100,000 AK, and Address A’s mining power share is 1%, the contract will allocate 1,000 USDT and 10,000 AK in dividends to Address A.
          </p>

          <h3>Purchase AK Token</h3>
          <p>
            The official website will open a quick purchase option for AK Token. To facilitate users, the platform will support mainstream cryptocurrencies like USDT, USDC, BTC and ETH for purchasing.
          </p>
          <p>
            At the same time, AK/USDT trading pools will be created on DEXs like Uniswap for users to conveniently swap.
          </p>
          <button className="mt-6 px-6 py-3 rounded-lg border border-green-400 text-green-400 hover:bg-green-500 hover:text-[#04130d] transition">
            Swap &gt;
          </button>
        </div>
      </section>
    </div>
  )
}