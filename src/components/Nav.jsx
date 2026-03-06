import { useState, useEffect, useRef } from 'react'

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [web3Open, setWeb3Open] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const web3Ref = useRef(null)
  const aboutRef = useRef(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (web3Ref.current && !web3Ref.current.contains(event.target)) {
        setWeb3Open(false)
      }
      if (aboutRef.current && !aboutRef.current.contains(event.target)) {
        setAboutOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleWeb3 = () => {
    setWeb3Open(!web3Open)
    setAboutOpen(false)
  }

  const toggleAbout = () => {
    setAboutOpen(!aboutOpen)
    setWeb3Open(false)
  }

  // Get current path for active state
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/'

  // Helper for active link styling
  const getLinkClass = (path) => {
    if (currentPath === path) {
      return "text-sm font-medium text-[#5eead4] transition"
    }
    return "text-sm font-medium text-white/80 hover:text-white transition"
  }

  // Helper for mobile active link styling
  const getMobileLinkClass = (path) => {
    if (currentPath === path) {
      return "block text-[#5eead4]"
    }
    return "block text-white/80 hover:text-white"
  }

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-gradient-to-r from-[#0c4d3f]/70 via-[#04130d]/70 to-[#05080d]/70 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-9">
            <a href="/" className="text-2xl font-extrabold tracking-tight leading-none">
              <span className="text-white">A</span>
              <span className="text-white/80">K</span>
            </a>
            <div className="flex items-center gap-4">
              <button className="text-sm font-medium text-white/80 hover:text-white transition flex items-center gap-1">
                English
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <button className="px-6 py-2 rounded-lg bg-[linear-gradient(180deg,#7ae7b3,#42d69a)] text-[#04130d] font-semibold shadow-[0_10px_30px_rgba(16,185,129,0.18)] hover:brightness-105 transition">
                Connect Wallet
              </button>
            </div>
            <a href="/project" className={getLinkClass('/project')}>Project</a>
            {/* Web3 Dropdown */}
            <div className="relative" ref={web3Ref}>
              <button 
                onClick={toggleWeb3}
                className="text-sm font-medium text-white/80 hover:text-white transition flex items-center"
              >
                Web3
                <svg 
                  className={`w-4 h-4 ml-1 transition-transform duration-200 ${web3Open ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {web3Open && (
                <div className="absolute left-0 mt-2 w-40 rounded-md bg-[#05080d]/90 shadow-lg ring-1 ring-black ring-opacity-5 py-1 z-50">
                  <a href="/swap" className="block px-4 py-2 text-sm text-white/80 hover:text-white">Swap</a>
                  <a href="/stake" className="block px-4 py-2 text-sm text-white/80 hover:text-white">Stake</a>
                  <a href="/listing" className="block px-4 py-2 text-sm text-white/80 hover:text-white">Listing</a>
                </div>
              )}
            </div>
            <a href="/akbot" className={getLinkClass('/akbot')}>AK Bot</a>
            {/* About Dropdown */}
            <div className="relative" ref={aboutRef}>
              <button 
                onClick={toggleAbout}
                className="text-sm font-medium text-white/80 hover:text-white transition flex items-center"
              >
                About
                <svg 
                  className={`w-4 h-4 ml-1 transition-transform duration-200 ${aboutOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {aboutOpen && (
                <div className="absolute left-0 mt-2 w-48 rounded-md bg-[#05080d]/90 shadow-lg ring-1 ring-black ring-opacity-5 py-1 z-50">
                  <a href="/whitepaper" className="block px-4 py-2 text-sm text-white/80 hover:text-white">Whitepaper</a>
                  <a href="/building" className="block px-4 py-2 text-sm text-white/80 hover:text-white">Building</a>
                  <a href="https://github.com/" className="block px-4 py-2 text-sm text-white/80 hover:text-white" target="_blank" rel="noopener noreferrer">Github</a>
                  <a href="/mediakit" className="block px-4 py-2 text-sm text-white/80 hover:text-white">AK Media Kit</a>
                  <a href="/join" className="block px-4 py-2 text-sm text-white/80 hover:text-white">Join us</a>
                  <a href="/deck" className="block px-4 py-2 text-sm text-white/80 hover:text-white">AK Deck (EN)</a>
                </div>
              )}
            </div>

          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
      {/* mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#05080d]/90 border-t border-white/10">
          <div className="px-4 py-3 space-y-2">
            <a href="/project" className={getMobileLinkClass('/project')}>Project</a>
            <div>
              <span className="block text-white/80 font-medium">Web3</span>
              <div className="pl-4 mt-1 space-y-1">
                <a href="/swap" className={getMobileLinkClass('/swap')}>Swap</a>
                <a href="/stake" className="block text-white/80 hover:text-white">Stake</a>
                <a href="/listing" className="block text-white/80 hover:text-white">Listing</a>
              </div>
            </div>
            <a href="/akbot" className={getMobileLinkClass('/akbot')}>AK Bot</a>
            <div>
              <span className="block text-white/80 font-medium">About</span>
              <div className="pl-4 mt-1 space-y-1">
                <a href="/whitepaper" className="block text-white/80 hover:text-white">Whitepaper</a>
                <a href="/building" className="block text-white/80 hover:text-white">Building</a>
                <a href="https://github.com/" className="block text-white/80 hover:text-white" target="_blank" rel="noopener noreferrer">Github</a>
                <a href="/mediakit" className="block text-white/80 hover:text-white">AK Media Kit</a>
                <a href="/join" className="block text-white/80 hover:text-white">Join us</a>
                <a href="/deck" className="block text-white/80 hover:text-white">AK Deck (EN)</a>
              </div>
            </div>
            <div className="pt-2 border-t border-white/10">
              <button className="w-full text-left text-white/80 hover:text-white">English</button>
            </div>
            <button className="w-full mt-2 px-6 py-2 rounded-lg bg-[linear-gradient(180deg,#7ae7b3,#42d69a)] text-[#04130d] font-semibold shadow-[0_10px_30px_rgba(16,185,129,0.18)] hover:brightness-105 transition">
              Connect Wallet
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
