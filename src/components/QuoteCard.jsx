import Loading from "./Loading";

export default function QuoteCard({ quote = "...", author = "Unknown",setTrigger=null, isLoading=true}) {
  return (
    <article className="bg-slate-900 p-6 rounded-3xl shadow-xl shadow-slate-950/20 border border-slate-800">
      <blockquote className="text-lg leading-relaxed text-slate-100">
        {isLoading?<Loading/>:`“${quote}”`}
      </blockquote>
      <div className="mt-4 text-right text-sm text-slate-400">— {author}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button className="px-4 py-2 bg-primary text-white rounded-full shadow hover:opacity-95 transition" onClick={ ()=>setTrigger((prev)=>prev+1)}>
          Next Quote
        </button>
        <button className="px-4 py-2 border border-slate-700 rounded-full text-slate-200 hover:bg-slate-800 transition">
          Save
        </button>
      </div>
    </article>
  );
}
