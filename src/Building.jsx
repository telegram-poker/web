import Nav from './components/Nav'

export default function Building() {
  const entries = [
    {
      version: 'APP V 1.5.14',
      date: '02/03 2026',
      details: ['Blacklist optimization', 'Added search function', 'Fixed some known bugs'],
    },
    {
      version: 'APP V 1.5.13',
      date: '27/02 2026',
      details: [
        'Fixed short deck win/loss statistics issue',
        'Optimized all-in win rate algorithm',
        'Fixed several known bugs',
      ],
    },
    {
      version: 'APP V 1.5.11',
      date: '19/01 2026',
      details: [
        'Adjusted the table opening settings',
        'Adjusted hand viewing costs, now supports pricing based on Pot',
        'Optimized in-table billing display issues',
        'Fixed several known bugs',
      ],
    },
    {
      version: 'APP V 1.5.10',
      date: '16/01 2026',
      details: [
        'Optimized in-game online invitation functionality',
        'Optimized foundational performance issues on select platforms',
        'Fixed several known bugs',
      ],
    },
    {
      version: 'APP V 1.5.9',
      date: '08/01 2026',
      details: [
        'Optimized certain infrastructure issues',
        'Updated club promotion-related systems',
        'Fixed several known bugs',
      ],
    },
    {
      version: 'APP V 1.5.7',
      date: '27/12 2025',
      details: ['Optimized the user ID system', 'Fixed several known bugs'],
    },
    {
      version: 'APP V 1.5.6',
      date: '25/12 2025',
      details: ['Fixed issues with the license verification process', 'Optimized the UI'],
    },
    {
      version: 'APP V 1.5.5',
      date: '19/12 2025',
      details: [
        'Optimized club member list',
        'Optimized in-table insurance bill',
        'Fixed several known bugs',
      ],
    },
    {
      version: 'APP V 1.5.4',
      date: '05/12 2025',
      details: [
        'Optimized betting amount issues',
        'Optimized the club promotion system',
        'Fixed some known bugs',
      ],
    },
    {
      version: 'APP V 1.5.2',
      date: '18/11 2025',
      details: ['Optimize the matchmaking system', 'Fix known bugs'],
    },
  ]

  return (
    <div className="min-h-screen bg-[#070b10] text-white relative overflow-x-hidden">
      <Nav />

      <div className="max-w-3xl mx-auto px-4 py-20">
        <h1 className="text-3xl font-bold mb-4">Building</h1>
        <p className="text-[#6f879e] mb-6">
          Project development progress will be updated in real-time on the
          Building page of the official website, making it easy for all users
          to stay informed about the project&apos;s progress.
        </p>

        <div className="flex items-center gap-6 mb-8">
          <label className="flex items-center gap-1 text-sm text-white/80">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 accent-green-400"
            />
            Website
          </label>
          <label className="flex items-center gap-1 text-sm text-white/80">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 accent-green-400"
            />
            APP
          </label>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/15" />
          {entries.map((e, idx) => (
            <div key={idx} className="relative flex mb-12">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-emerald-400" />
              <div className="ml-8 flex-1">
                <div className="bg-[#05080d]/90 border border-white/10 rounded-lg p-4">
                  <div className="font-semibold text-white">{e.version}</div>
                  <ul className="mt-2 text-sm text-white/80 list-disc list-inside">
                    {e.details.map((d, j) => (
                      <li key={j}>{d}</li>
                    ))}
                  </ul>
                  <div className="mt-2 text-xs text-white/40">{e.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
