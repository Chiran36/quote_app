import React from 'react'

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Quote App</h1>
          <p className="text-sm text-slate-500">Small playground to practice useEffect</p>
        </div>
        <nav className="space-x-4 text-slate-600">
          <a className="hover:text-slate-800" href="#">Home</a>
          <a className="hover:text-slate-800" href="#">Saved</a>
        </nav>
      </div>
    </header>
  )
}
