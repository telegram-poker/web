import Nav from './components/Nav'
import Footer from './components/Footer'
import Hero from './components/Hero'

function Home() {
  return (
    <div className="min-h-screen bg-[#070b10] text-white relative overflow-x-hidden">
      {/* repeating light green wash from hero so homepage shares same feel */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c4d3f]/70 to-transparent" />
        <div className="absolute top-0 left-0 right-0 h-[720px] bg-[radial-gradient(circle_at_40%_0%,rgba(16,185,129,0.50),rgba(0,0,0,0)_35%)]" />
      </div>

      <Nav />
      <Hero />

      {/* Tagline */}
      <section className="py-12 px-4 text-center">
        <h2 className="text-4xl font-bold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-400">
            A group of poker enthusiasts' dream
          </span>
        </h2>
      </section>

      {/* Why AK Poker & ak.com Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">Why AK Poker Exists</h3>
            <div className="mb-6 rounded-lg overflow-hidden">
              <img
                src="https://placehold.co/720x360/0b1220/4b5563?text=Poker+Table"
                alt="Poker"
                className="w-full opacity-55 grayscale contrast-125"
              />
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              We are a group of dedicated Texas Hold&apos;em enthusiasts who recently united with a shared vision. Disheartened with the existing landscape of poker, a seasoned poker expert proposed a compelling idea:
            </p>
            <p className="text-[#6f879e] mb-4 leading-relaxed">Why not establish a unique poker experience?</p>
            <p className="text-[#6f879e] leading-relaxed">
              And thus, our journey unfolded. We aspire not only to deliver an exceptional Texas Hold&apos;em game but also to provide users with the chance to become stakeholders and collaboratively oversee the platform!
            </p>
          </div>

          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">ak.com</h3>
            <div className="mb-6 rounded-xl overflow-hidden bg-[linear-gradient(180deg,rgba(25,33,44,0.8),rgba(10,14,20,0.8))] border border-white/10 p-14 flex items-center justify-center">
              <div className="text-6xl font-extrabold tracking-widest text-white/35">AK.COM</div>
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              The AK Poker platform has heavily invested in the premium domain ak.com, which represents the strength of potent starting hands in poker and signifies our determination to create an exceptional Texas Hold&apos;em game!
            </p>
            <p className="text-[#6f879e] leading-relaxed">
              AK Poker will undoubtedly be a completely different Texas Hold&apos;em!
            </p>
          </div>
        </div>
      </section>

      {/* Tokens & Governance Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">Issuance of AK Tokens</h3>
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                  <span className="text-4xl font-bold text-white">AK</span>
                </div>
                <div className="text-5xl font-bold text-white mb-4">1,000,000,000</div>
              </div>
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              To ensure all users can engage in platform governance and become AK Poker shareholders, we&apos;re introducing AK Token.
            </p>
            <p className="text-[#6f879e] mb-6 leading-relaxed">
              AK Token, AK Poker&apos;s platform token, boasts a total supply of 1,000,000,000 tokens, with 40,000,000 (18.8%)
              available for ultra-low-priced public sale on our official website.
            </p>
            <button className="text-emerald-500 hover:text-emerald-400 transition flex items-center">
              Swap Now &gt;
            </button>
          </div>

          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">Stake AK, participate in governance.</h3>
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="text-6xl font-bold text-white mb-4">DAO</div>
                <div className="flex justify-center space-x-4">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full border-2 border-gray-500"></div>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              Stake AK Tokens on the AK website. By staking just 10,000 AK Tokens, you have the opportunity to participate in platform governance.
            </p>
            <p className="text-[#6f879e] mb-6 leading-relaxed">
              A DAO will be established in the future. We hope poker enthusiasts will become stakeholders and help govern AK Poker.
            </p>
            <button className="text-emerald-500 hover:text-emerald-400 transition flex items-center">
              Stake Now &gt;
            </button>
          </div>
        </div>
      </section>

      {/* Dividends & Transparency Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">On-chain dividends</h3>
            <div className="flex items-center justify-center py-12">
              <div className="relative">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center transform -rotate-12">
                  <span className="text-7xl font-bold text-white">100%</span>
                </div>
              </div>
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              After covering operational costs and buybacks, 100% of AK platform profits will be used for dividends. The team will not access these profits except for force majeure.
            </p>
            <p className="text-[#6f879e] mb-6 leading-relaxed">
              Dividends will be distributed whenever platform profits reach $100,000. All addresses staking AK Tokens will receive dividends, ensuring genuine passive income.
            </p>
            <button className="text-emerald-500 hover:text-emerald-400 transition flex items-center">
              Learn More &gt;
            </button>
          </div>

          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">Dashboard Full Data Transparency</h3>
            <div className="flex items-center justify-center py-12">
              <div className="w-64 h-48 rounded-xl bg-slate-800 border border-slate-700 p-6">
                <svg className="w-full h-full" viewBox="0 0 200 100">
                  <polyline
                    points="0,80 40,60 80,70 120,40 160,50 200,20"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="3"
                  />
                  <circle cx="200" cy="20" r="4" fill="#10b981" />
                  <line x1="200" y1="20" x2="210" y2="10" stroke="#10b981" strokeWidth="2" />
                  <line x1="210" y1="10" x2="220" y2="0" stroke="#10b981" strokeWidth="2" />
                </svg>
              </div>
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              To ensure transparency, the platform will provide core operational data, including game records, earnings, and on-chain dividends, to users with stake 10,000 AK Tokens or more.
            </p>
            <p className="text-[#6f879e] mb-6 leading-relaxed">
              Platform revenue comes from club shares, in-game consumption, and events. We will report overall platform earnings and and provide match records to ensure transparency and verifiability.
            </p>
            <button className="text-emerald-500 hover:text-emerald-400 transition flex items-center">
              Check Now &gt;
            </button>
          </div>
        </div>
      </section>

      {/* AK Poker Focus & Web3 Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">AK Poker Focuses on Texas Hold&apos;em</h3>
            <div className="flex items-center justify-center py-12">
              <div className="flex space-x-4">
                <div className="w-24 h-32 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center text-4xl font-bold text-white shadow-xl">
                  A
                </div>
                <div className="w-24 h-32 bg-gradient-to-br from-slate-600 to-slate-700 rounded-lg flex items-center justify-center text-4xl font-bold text-white shadow-xl">
                  K
                </div>
                <div className="flex flex-col space-y-2">
                  <div className="w-16 h-6 bg-slate-700 rounded"></div>
                  <div className="w-16 h-6 bg-slate-700 rounded"></div>
                  <div className="w-16 h-6 bg-slate-700 rounded"></div>
                </div>
              </div>
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              AK Poker is a platform dedicated to Texas Hold&apos;em, and we will focus on refining our products in core game modes such as Cash Games, Private Games, and Tournaments, providing players with the ultimate gaming experience.
            </p>
            <p className="text-[#6f879e] mb-6 leading-relaxed">
              According to actual needs, the platform will also offer different variations of Texas Hold&apos;em games, including Short Deck, Omaha, All-in or Fold, and Texas Cowboy, in line with our commitment to focusing on Texas Hold&apos;em.
            </p>
          </div>

          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">Web3 Innovative Settlement System</h3>
            <div className="flex items-center justify-center py-12">
              <div className="relative w-64 h-32">
                <div className="absolute left-8 top-8 w-20 h-20 bg-slate-700 rounded-lg flex items-center justify-center">
                  <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" />
                  </svg>
                </div>
                <div className="absolute right-8 top-8 w-20 h-20 bg-slate-700 rounded-lg flex items-center justify-center">
                  <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" />
                  </svg>
                </div>
                <svg className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-16" viewBox="0 0 100 50">
                  <path d="M 20 25 Q 50 0 80 25" stroke="#10b981" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                  <path d="M 80 25 Q 50 50 20 25" stroke="#10b981" strokeWidth="2" fill="none" strokeDasharray="5,5" />
                </svg>
              </div>
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              AK Poker integrates Web3 deeply. Besides issuing tokens for dividends, it will also introduce an innovative settlement system.
            </p>
            <p className="text-[#6f879e] mb-6 leading-relaxed">
              In an upcoming update, we&apos;ll introduce the AK application chain. Player assets will be minted 1:1 on the chain, locked by smart contracts pre-game. Profits will be automatically distributed post-game.
            </p>
            <button className="text-emerald-500 hover:text-emerald-400 transition flex items-center">
              Learn More &gt;
            </button>
          </div>
        </div>
      </section>

      {/* Safety & Roadmap Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">Safety and Assurance Open Source Contracts</h3>
            <div className="flex items-center justify-center py-12">
              <div className="bg-slate-800 rounded-xl p-8 font-mono text-sm text-gray-400">
                <div>&gt; Load4Address()</div>
                <div>&gt; LaunchBlockHash()</div>
                <div>&gt; Unlocked()</div>
                <div className="mt-4 flex items-center justify-center">
                  <svg className="w-16 h-16 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 015.905-.75 1 1 0 001.937-.5A5.002 5.002 0 0010 2z" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-[#6f879e] mb-4 leading-relaxed">
              In tandem with our commitment to operational data transparency, we will extend maximum openness to contracts governing user funds.
            </p>
            <p className="text-[#6f879e] mb-6 leading-relaxed">
              Every on-chain contract within AK Poker, including game buy-in and settlement, on-chain staking, platform token issuance, and additional issuances, will be open-source. These contracts will undergo rigorous code audits conducted by professional security organizations.
            </p>
          </div>

          <div className="rounded-2xl p-8 border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,26,0.82),rgba(6,10,15,0.62))] shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">RoadMap & Development Progress</h3>
            <div className="relative mt-2 mb-8 px-4">
              <div className="absolute left-4 right-4 top-[30px] h-px bg-white/10" />
              <div className="absolute left-4 right-4 top-[30px] h-px bg-[linear-gradient(90deg,rgba(16,185,129,0),rgba(16,185,129,0.95),rgba(16,185,129,0))]" />

              <div className="relative flex items-center justify-between">
                <div className="text-xs text-white/40">2023.11.15</div>
                <div className="text-xs text-white/40">2024.Q2</div>
              </div>

              <div className="relative mt-3 flex items-center justify-center">
                <div className="absolute left-0 right-0 top-[18px] flex items-center justify-between px-0">
                  <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <div className="h-2.5 w-2.5 rounded-full bg-white/30" />
                </div>
                <div className="relative mt-7 text-sm text-white/70">
                  <div className="mx-auto h-3 w-3 rounded-full bg-white/55 shadow-[0_0_0_5px_rgba(16,185,129,0.22)]" />
                  <div className="mt-3 text-center text-xs text-white/55">2024.02.10</div>
                </div>
              </div>
            </div>

            <p className="text-[#6f879e] mb-6 leading-relaxed">
              The team will publicly share the AK Poker plan, updates, and development progress through GitHub and the official website&apos;s Building page, providing detailed project updates to all users.
            </p>
            <p className="text-[#6f879e] mb-8 leading-relaxed">
              In the future, staking users via AK DAO will be able to directly influence the platform&apos;s development and progress.
            </p>
            <a href="/building" className="text-white/45 hover:text-white transition flex items-center gap-2">
              Learn About Development Progress <span className="text-white/35">&gt;</span>
            </a>
          </div>
        </div>
      </section>

      {/* RoadMap & Milestones */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-300">
              RoadMap & Milestones
            </span>
          </h2>

          <div className="relative mx-auto max-w-3xl">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/15 -translate-x-1/2" />
            <div className="absolute left-1/2 top-0 h-[300px] w-px bg-emerald-400/80 -translate-x-1/2 shadow-[0_0_20px_rgba(16,185,129,0.35)]" />

            {[
              { date: '2023.11.15', title: 'Formation of AK Team', side: 'left', active: true },
              { date: '2023.12.10', title: 'Developing Web3 Strategy', side: 'right', active: true },
              { date: '2024.02.08', title: 'AK Poker Beta', side: 'left', active: true },
              { date: '2024.04.06', title: 'Issuance of AK Token', side: 'right', active: true },
              { date: '2024.04.20', title: 'ak.com Launch', side: 'left', active: false },
              { date: '2024.04.30', title: 'Official Launch of AK Poker', side: 'right', active: false },
              { date: 'Q3 ~ Q4 2024', title: 'Small-scale trial operation', side: 'left', active: false },
              { date: 'Q4 2024', title: 'Reconstruct the game', side: 'right', active: false },
            ].map((m, idx) => (
              <div key={idx} className="relative min-h-[86px]">
                <div
                  className={`absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                    m.active ? 'bg-emerald-400 shadow-[0_0_18px_rgba(16,185,129,0.45)]' : 'bg-white/35'
                  }`}
                />
                <div
                  className={`absolute left-1/2 top-1/2 h-px w-[140px] -translate-y-1/2 ${
                    m.side === 'left' ? '-translate-x-full' : ''
                  } ${m.active ? 'bg-emerald-400/60' : 'bg-white/10'}`}
                />
                <div
                  className={`absolute top-1/2 -translate-y-1/2 w-[320px] ${
                    m.side === 'left' ? 'right-1/2 pr-10 text-right' : 'left-1/2 pl-10 text-left'
                  }`}
                >
                  <div className="text-xs text-white/45 mb-2">{m.date}</div>
                  <div className="text-lg font-semibold text-white/90">{m.title}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <button className="px-6 py-2 rounded-lg bg-white/10 border border-white/10 text-white/70 hover:text-white hover:bg-white/15 transition">
              View Detailed Plan
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
