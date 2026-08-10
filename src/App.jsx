import React from 'react'
import Header from './components/Header'
import QuoteCard from './components/QuoteCard'
import UseEffectDemo from './components/UseEffectDemo'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="md:col-span-2">
            <QuoteCard
              quote={"The only limit to our realization of tomorrow is our doubts of today."}
              author={"Franklin D. Roosevelt"}
            />

            <p className="mt-4 text-sm text-slate-600">
              Note: All interactivity and data fetching should be implemented by you. This layout is intentionally minimal so you can practice useEffect.
            </p>
          </section>

          <aside className="md:col-span-1">
            <UseEffectDemo />
          </aside>
        </div>
      </main>

      <footer className="border-t bg-white py-4">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500">
          Built for learning useEffect — wiring and logic is yours.
        </div>
      </footer>
    </div>
  )
}
