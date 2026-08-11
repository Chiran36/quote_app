import { useState, useEffect } from 'react'

export default function UseEffectDemo() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    // Example useEffect skeleton:
    // - To run once on mount: use [] as dependency
    // - To run when `count` changes: use [count]
    // - Add your data fetching or side effects here
    console.log('useEffect fired — put your logic here')

    return () => {
      // cleanup when component unmounts or before next effect
      console.log('cleanup (if needed)')
    }
  }, []) // replace [] with [count] to run when `count` changes

  return (
    <div className="bg-slate-900 p-5 rounded-3xl shadow-xl shadow-slate-950/20 border border-slate-800">
      <h2 className="text-sm font-semibold text-slate-100">useEffect playground</h2>
      <p className="mt-2 text-sm text-slate-400">
        This component demonstrates where to add effects. The console logs show when the effect runs.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          onClick={() => setCount(c => c + 1)}
          className="px-3 py-2 bg-primary text-white rounded-full shadow hover:opacity-95 transition"
        >
          Increment
        </button>
        <div className="text-sm text-slate-200">count: {count}</div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Tip: Try changing the dependency array in the effect to [count] to re-run when count changes.
      </p>
    </div>
  )
}
