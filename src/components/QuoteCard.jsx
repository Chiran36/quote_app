import React from 'react'

export default function QuoteCard({ quote = '...', author = 'Unknown' }) {
  return (
    <article className="bg-white p-6 rounded-lg shadow">
      <blockquote className="text-lg leading-relaxed text-slate-800">“{quote}”</blockquote>
      <div className="mt-4 text-right text-sm text-slate-600">— {author}</div>
      <div className="mt-6 flex gap-3">
        <button className="px-4 py-2 bg-primary text-white rounded hover:opacity-95">Next Quote</button>
        <button className="px-4 py-2 border rounded text-slate-700">Save</button>
      </div>
    </article>
  )
}
