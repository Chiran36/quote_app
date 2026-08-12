import Header from "./components/Header";
import QuoteCard from "./components/QuoteCard";
import { useEffect, useState } from "react";

const KEY = "y7zI52AHG3YCQBi0kKqONqOuXmJiVpdq5l5O1Jwi";

export default function App() {
  const [quote, setQuote] = useState(null);
  const [author, setAuthor] = useState(null);
  const [error,setError] = useState(null);
  const [trigger,setTrigger] = useState(0);
  const [isLoading,setIsLoading] = useState(null);
  
  useEffect(() => {
    async function fetchQuote() {
      try {
        setIsLoading(true);
        setError(null);
        const res = await fetch(`https://api.api-ninjas.com/v2/randomquotes`, {
          headers: {
            "X-Api-Key": KEY,
          },
        });
        if(!res.ok) throw new Error("Something went wrong with fetching movies");

        const data = await res.json();
        if(data.Response === "False") throw new Error("something is wrong")
        setQuote(() => data[0].quote);
        setAuthor(() => data[0].author);
      
      } catch (err) {
        setError(err);

      } finally {
        setIsLoading(false);
      }
    }
    fetchQuote();
  }, [trigger]);
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <section className="md:col-span-2">
            <QuoteCard quote={quote} author={author} setTrigger={setTrigger} isLoading={isLoading} />

            {/* <p className="mt-4 text-sm text-slate-400">
              Note: All interactivity and data fetching should be implemented by
              you. This layout is intentionally minimal so you can practice
              useEffect.
            </p> */}
          </section>

          <aside className="md:col-span-1"></aside>
        </div>
      </main>

      <footer className="border-t border-slate-800 bg-slate-950 py-4">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500">
          Built for learning useEffect — wiring and logic is yours.
        </div>
      </footer>
    </div>
  );
}
