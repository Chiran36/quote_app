export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950/95 shadow-sm backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-slate-100">Quote App</h1>
          <p className="text-sm text-slate-400">A simple quote application that gives random quotes</p>
        </div>
        <nav className="space-x-4 text-slate-400">
          <a className="hover:text-slate-100" href="#">Home</a>
          <a className="hover:text-slate-100" href="#">Saved</a>
        </nav>
      </div>
    </header>
  )
}
