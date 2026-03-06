import React from 'react';
import Nav from './components/Nav';

/**
 * AK Poker Bot Landing Page
 * Replicated using Tailwind CSS 4.0 matching the provided design screenshots.
 */
export default function AKBotPage() {
  return (
    <div className="min-h-screen bg-[#0b0f16] text-[#e5e7eb] font-sans selection:bg-green-500/30">
      <Nav />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl md:text-6xl font-serif">
            Hello, this is <br />
            <span className="text-[#5eead4] font-bold">AKPoker Bot</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-lg leading-relaxed">
            We help you organize a poker game on Telegram with AKPoker Bot. 
            With just a few simple settings, you can organize your friends to 
            play Texas together and earn great money.
          </p>
          <button className="flex items-center gap-2 bg-[#5eead4] text-[#0b0f16] px-8 py-3 rounded-xl font-bold hover:brightness-110 transition-all transform hover:scale-105">
            Try bot now 
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
          </button>
        </div>

        {/* Hero Visual Mockup */}
        <div className="relative">
          <img 
            src="https://placehold.co/600x400/111827/5eead4?text=AK+Bot+Interface+Mockup" 
            alt="Bot Interface" 
            className="rounded-3xl shadow-2xl border border-gray-800"
          />
        </div>
      </section>

      {/* Add the Bot Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="bg-[#111827]/50 rounded-[2rem] p-8 md:p-12 border border-gray-800">
          <h2 className="text-3xl font-serif text-[#5eead4] mb-8">Add the bot</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="bg-white p-2 rounded-lg w-fit">
                <img src="https://placehold.co/150x150/ffffff/000000?text=QR+CODE" alt="QR" />
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>• Scan the QR code</li>
                <li>• Search <span className="text-green-400">@AKGameTxh_bot</span> in telegram</li>
              </ul>
            </div>
            {/* Guide Steps */}
            <div className="col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <img src="https://placehold.co/200x400/1f2937/ffffff?text=Android+Step" alt="Android" className="rounded-xl mx-auto border border-gray-700" />
                <p className="mt-2 font-bold text-green-400">Android</p>
              </div>
              <div className="text-center">
                <img src="https://placehold.co/200x400/1f2937/ffffff?text=iPhone+Step" alt="iPhone" className="rounded-xl mx-auto border border-gray-700" />
                <p className="mt-2 font-bold text-green-400">iPhone</p>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 p-4 rounded-xl flex flex-col justify-center">
                <p className="text-sm">
                  <span className="font-bold text-green-400">Note:</span> Don't forget to afford the admin permission for the bot.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Open & Create Table */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-serif text-[#5eead4] mb-6">Open AK Poker</h2>
          <ul className="space-y-4 text-gray-300">
            <li className="flex gap-2">
              <span className="text-green-400">•</span>
              Enter "/" in the telegram group input box, choose "Play AKPoker".
            </li>
            <li className="flex gap-2">
              <span className="text-green-400">•</span>
              Club is automatically created on your first entry.
            </li>
          </ul>
          <img src="https://placehold.co/400x300/111827/5eead4?text=App+Interface" alt="App" className="mt-8 rounded-2xl border border-gray-800" />
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl font-serif text-[#5eead4]">Create the table</h2>
          <p className="text-sm text-gray-400 italic">Only the owner & admin can set the table</p>
          <div className="space-y-4 text-sm">
            <div className="bg-[#1a202c] p-4 rounded-xl border-l-4 border-yellow-500">
              <h4 className="font-bold text-yellow-500 mb-2">Attention:</h4>
              <p>Set USDT as game's chip. Real-time settlement by platform.</p>
            </div>
            <p>Three types of rakes: per round, per hand, or water-only.</p>
            <div className="p-4 rounded-xl bg-green-900/20 text-green-400 border border-green-800/50">
              Note: You can turn off the rake when playing for fun.
            </div>
          </div>
          <img src="https://placehold.co/400x200/000000/ff0000?text=Squid+Game+Mode" alt="Special Mode" className="rounded-xl" />
        </div>
      </section>

      {/* Revenue/Make Money Section */}
      <section className="bg-[#090d14] py-20 px-6 border-y border-gray-800">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-serif text-[#5eead4] mb-4">Make huge money</h2>
          <p className="text-yellow-500 font-medium mb-16">Using AKPoker Bot to group Texas Hold'em is the easiest way to make money!</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Rake Card */}
            <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 text-left">
              <div className="h-12 w-full bg-green-400 rounded-xl mb-6 flex items-center justify-center text-[#0b0f16] font-bold text-xl">Rake</div>
              <ul className="space-y-2 text-gray-400 mb-8">
                <li>- Buy-in fee</li>
                <li>- Rake per round</li>
                <li>- Rake per Pot</li>
              </ul>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border-4 border-green-400 flex items-center justify-center text-green-400 font-bold">93%</div>
                <div className="text-sm">Club Star 3 Ratio</div>
              </div>
            </div>

            {/* Consumption Card */}
            <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 text-left">
              <div className="h-12 w-full bg-[#5eead4] rounded-xl mb-6 flex items-center justify-center text-[#0b0f16] font-bold text-xl">Consumption</div>
              <ul className="space-y-2 text-gray-400 mb-8">
                <li>- Delay / Emojis</li>
                <li>- Pay to see hands</li>
                <li>- Pay to cut deck</li>
              </ul>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border-4 border-[#5eead4] flex items-center justify-center text-[#5eead4] font-bold">93%</div>
                <div className="text-sm">Shared Revenue</div>
              </div>
            </div>

            {/* Insurance Card */}
            <div className="bg-[#111827] p-8 rounded-3xl border border-gray-800 text-left">
              <div className="h-12 w-full bg-blue-400 rounded-xl mb-6 flex items-center justify-center text-[#0b0f16] font-bold text-xl">Insurance</div>
              <p className="text-sm text-gray-400 mb-8">The club opens insurance to earn premiums and is liable for compensation.</p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border-4 border-blue-400 flex items-center justify-center text-blue-400 font-bold">100%</div>
                <div className="text-sm">Club Earns All</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Settlement */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-serif text-[#5eead4] mb-8">Real-time settlement</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-gray-400">
            <p>After the game, there will be a settlement immediately, and income is clearly shown to owner and admin.</p>
            <p>AKPoker Bot pushes a bill to the owner privately. Set bill push by day or game.</p>
            <div className="bg-green-500/10 text-green-400 p-4 rounded-xl border border-green-500/20">
              Note: All you need to do is group the game, AKPoker Bot does everything else for you!
            </div>
          </div>
          <img src="https://placehold.co/500x350/111827/5eead4?text=Settlement+Logs" alt="Settlement" className="rounded-2xl shadow-xl" />
        </div>
      </section>

      {/* Social & Guides Footer */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-gray-800">
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-black rounded-3xl overflow-hidden aspect-video relative group">
            <img src="https://placehold.co/600x400/000000/ffffff?text=Youtube+Video" alt="Video" className="w-full h-full object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all">
               <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
                 <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1"></div>
               </div>
            </div>
          </div>
          <div className="bg-[#1da1f2]/10 rounded-3xl p-8 border border-[#1da1f2]/20">
             <h4 className="text-[#1da1f2] font-bold mb-4 flex items-center gap-2">
               Twitter Guide @ak_web3poker
             </h4>
             <div className="h-40 bg-gray-800/50 rounded-xl"></div>
          </div>
        </div>

        <div className="text-center">
          <p className="mb-8 text-gray-500 uppercase tracking-widest text-sm">Detailed Expert Guidance</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Chinese', 'English', 'Korean'].map((lang) => (
              <button key={lang} className="px-8 py-2 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full hover:bg-green-500 hover:text-black transition-all">
                {lang} guide &gt;
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer simple */}
      <footer className="py-12 text-center text-gray-600 border-t border-gray-900">
        <p>© 2026 AK Poker Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
