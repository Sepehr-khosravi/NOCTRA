"use client";
import { FormEvent, useEffect, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { audius, type Track } from "@/lib/audius";
import { TrackRow } from "@/components/track-row";
import Link from "next/link";
export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  async function runSearch(value: string) {
    if (!value.trim()) return;
    setLoading(true); setError(""); setSearched(true);
    try { setResults(await audius.search(value.trim(), 30) ?? []); }
    catch (e) { setError(e instanceof Error ? e.message : "Search failed"); setResults([]); }
    finally { setLoading(false); }
  }
  useEffect(() => { const initial = new URLSearchParams(window.location.search).get("q"); if (initial) { setQuery(initial); runSearch(initial); } }, []);
  const submit = (e: FormEvent) => { e.preventDefault(); runSearch(query); };
  return <div className="search-page">
    <div className="eyebrow">THE SOUND IS OUT THERE</div><h1>Discover<span className="red-period">.</span></h1>
    <p className="page-intro">Search the open music universe. Find a track, follow a feeling.</p>
    <form className="big-search" onSubmit={submit}><Search size={21}/><input autoFocus value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="What are you in the mood for?"/>{query && <button type="button" onClick={()=>{setQuery("");setResults([]);setSearched(false);}}><X size={17}/></button>}<button type="submit" className="search-submit" disabled={loading}>{loading ? "Searching..." : "Search"}</button></form>
    <div className="search-meta"><span>{searched ? `${results.length} RESULTS` : "START WITH A SOUND"}</span><span><SlidersHorizontal size={14}/> AUDIO CATALOG</span></div>
    {error && <div className="inline-error">{error}</div>}
    {loading ? <div className="track-list">{Array.from({length:7}).map((_,i)=><div className="row-skeleton" key={i}/>)}</div> :
      results.length ? <div className="track-list">{results.map((track,i)=><TrackRow key={track.id} track={track} index={i} list={results}/>)}</div> :
      searched ? <div className="empty-state"><Search size={26}/><h3>No tracks found</h3><p>Try a different artist, title, or keyword.</p></div> :
      <div className="search-suggestions"><div className="suggestion-label">A FEW PLACES TO BEGIN</div><div className="suggestion-grid">{["Ambient","Electronic","Indie","Jazz","House","Instrumental"].map((item,i)=><button key={item} onClick={()=>{setQuery(item);runSearch(item);}}><span>0{i+1}</span>{item}<b>↗</b></button>)}</div><p className="powered-note">Music discovery powered by Audius. <Link href="/">Back to home</Link></p></div>}
  </div>;
}
