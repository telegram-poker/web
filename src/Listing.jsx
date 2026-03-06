import Nav from './components/Nav'
import Footer from './components/Footer'

export default function Project() {
  const mockItems = [
    {
      id: 1,
      icon: 'https://placehold.co/40x40/0bff7d/000000?text=USDT',
      name: 'USDT',
      type: 'Stable coin',
      launch: '25/04 2024',
      clubGames: '71,966',
      clubHands: '7,031,710',
      totalGames: '72,996',
      totalHands: '7,136,585',
      status: 'Already online',
    },
    {
      id: 2,
      icon: 'https://placehold.co/40x40/0bff7d/000000?text=AK',
      name: 'AK',
      type: 'Game',
      launch: '25/04 2024',
      clubGames: '56',
      clubHands: '2,755',
      totalGames: '57',
      totalHands: '2,755',
      status: 'Already online',
    },
    // ...additional sample rows
  ];

  return (
    <div className="min-h-screen bg-brand-dark text-white relative overflow-x-hidden selection:bg-brand-green/30">
      <Nav />

      <main className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-extrabold text-center mb-6">
          Quick listing, supporting any token-based initiatives.
        </h1>
        <p className="text-center text-gray-400 mb-12">
          —Public chain, Defi, Game, Depin, MEME... Play Texas Hold'em with community friends
        </p>

        {/* filter section */}
        <div className="max-w-3xl mx-auto bg-[#0b1220]/50 border border-white/10 rounded-lg p-6 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4">
          <div className="flex flex-wrap gap-4">
            <select className="bg-[#0b1220] border border-white/20 rounded-lg px-4 py-2">
              <option>Project Type</option>
            </select>
            <input
              type="text"
              placeholder="Token name / contract"
              className="bg-[#0b1220] border border-white/20 rounded-lg px-4 py-2 flex-1"
            />
            <input
              type="text"
              placeholder="Launch date"
              className="bg-[#0b1220] border border-white/20 rounded-lg px-4 py-2"
            />
          </div>
          <button className="bg-brand-green hover:brightness-105 text-black font-medium px-6 py-2 rounded-lg transition">
            Apply
          </button>
        </div>

        <div className="mt-4 text-sm flex items-center justify-center gap-2">
          <input
            id="notUS"
            type="checkbox"
            className="h-4 w-4 text-brand-green bg-[#0b1220] border-white/20 rounded"
          />
          <label htmlFor="notUS" className="text-gray-400">
            We are not a US-based project, and we will not promote users from the US region.
          </label>
        </div>

        {/* listing rows */}
        <div className="mt-12 space-y-4">
          {mockItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#0b1220]/80 border border-white/10 rounded-lg p-4 flex flex-col md:flex-row items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.icon}
                  alt={item.name}
                  className="w-12 h-12 rounded-full"
                />
                <span className="font-semibold">{item.name}</span>
                <span className="text-xs text-gray-400">{item.type}</span>
              </div>
              <div className="hidden md:flex flex-1 justify-between px-8 text-xs text-gray-300">
                <span>{item.launch}</span>
                <span>{item.clubGames}</span>
                <span>{item.clubHands}</span>
                <span>{item.totalGames}</span>
                <span>{item.totalHands}</span>
              </div>
              <div className="flex items-center gap-1 mt-2 md:mt-0">
                <span className="text-brand-green font-medium">{item.status}</span>
                <svg
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* pagination & items per page */}
        <div className="mt-8 flex items-center justify-between text-sm text-gray-400">
          <div>
            Items per page
            <select className="ml-2 bg-[#0b1220] border border-white/20 rounded px-2 py-1">
              <option>10</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-1 rounded bg-white/10">&lt;</button>
            <span>1</span>
            <button className="p-1 rounded bg-white/10">&gt;</button>
          </div>
        </div>

        {/* listing instructions */}
        <div className="mt-12 prose prose-invert prose-emerald max-w-none">
          <h2>Listing Instructions</h2>
          <ol className="list-decimal list-inside space-y-4 text-gray-300">
            <li>
              <strong>Listing Application</strong>
              <p className="text-gray-400">
                - Any project can apply for listing on the AK platform. After submission, the operations team will contact you via email.
              </p>
            </li>
            <li>
              <strong>Listing Requirements.</strong>
              <p className="text-gray-400">
                - Requires a project official website, white paper, and official Twitter<br />- The game is not supported for users in the
                United States and China. Please consider this requirement.
              </p>
            </li>
            <li>
              <strong>Supported Networks</strong>
              <p className="text-gray-400">
                - Currently, we can quickly support EVM chain listings.<br />- Other mainnet tokens require special support..
              </p>
            </li>
          </ol>
          <p className="text-gray-400">
            For more details, please refer to the Help Center{' '}
            <a className="text-brand-green" href="/help/listing">
              Listing
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
