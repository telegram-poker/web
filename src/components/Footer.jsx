import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* logo/link */}
          <a href="/" className="flex items-center space-x-2 mb-6 md:mb-0">
            <div className="text-3xl font-bold">
              <span className="text-emerald-400">A</span>
              <span className="text-red-500">K</span>
            </div>
            <span className="text-white font-bold">|POKER</span>
          </a>

          <div className="flex space-x-6 mb-6 md:mb-0">
            <a href="#" className="text-gray-400 hover:text-white transition">
              {/* X */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.9 2H22l-6.78 7.74L23 22h-6.46l-5.05-6.58L5.73 22H2.6l7.25-8.28L1.5 2H8.1l4.56 5.94L18.9 2zm-1.14 18h1.72L7.17 3.9H5.33L17.76 20z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              {/* Telegram */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22.05 2.67c.3-.14.65-.07.87.18.22.25.29.6.18.9l-7.9 19.23c-.13.33-.43.56-.78.6-.35.04-.7-.12-.9-.41l-3.82-5.53-4.23 3.89c-.26.24-.64.3-.96.16-.32-.14-.52-.46-.51-.81l.08-5.97L20.6 3.5c.26-.18.6-.2.86-.05.26.15.42.45.41.75l.18-.53zM9.3 15.3l4.84 3.5 5.03-12.23L7.43 13.3l1.87.61z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              {/* YouTube */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.5V8.5L15.8 12l-6.2 3.5z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              {/* Discord */}
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.32 4.5A19.8 19.8 0 0016.6 3.3c-.16.29-.35.68-.48.98a18.9 18.9 0 00-4.24 0c-.13-.3-.32-.7-.48-.98A19.8 19.8 0 003.68 4.5C1.39 7.86.77 11.1 1.08 14.29a19.9 19.9 0 006.04 3.06c.49-.66.93-1.36 1.3-2.1-.71-.27-1.39-.6-2.03-1 .17-.13.33-.27.49-.41 3.92 1.84 8.16 1.84 12.03 0 .16.14.33.28.49.41-.64.4-1.32.73-2.03 1 .37.74.81 1.44 1.3 2.1a19.9 19.9 0 006.04-3.06c.36-3.69-.61-6.9-2.24-9.79zM8.5 13.5c-.74 0-1.35-.68-1.35-1.52 0-.84.6-1.52 1.35-1.52.76 0 1.37.69 1.35 1.52 0 .84-.6 1.52-1.35 1.52zm7 0c-.74 0-1.35-.68-1.35-1.52 0-.84.6-1.52 1.35-1.52.76 0 1.37.69 1.35 1.52 0 .84-.6 1.52-1.35 1.52z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
              </svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>
          </div>

          <div className="text-gray-400 text-sm">
            For media inquiries, please contact media@ak.com
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm mt-8 pt-8 border-t border-slate-800">
          <p>&copy; 2024 AK Poker. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
