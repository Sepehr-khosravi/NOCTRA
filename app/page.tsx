"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronRight, Disc3, Headphones, Sparkles } from "lucide-react";
import Link from "next/link";
import { audius, type Track } from "@/lib/audius";
import { TrackCard } from "@/components/track-card";
import { TrackRow } from "@/components/track-row";
import { usePlayer } from "@/store/player";

export default function HomePage() {
  const [trending, setTrending] = useState<Track[]>([]);
  const [latest, setLatest] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const favorites = usePlayer((s) => s.favorites);
  const recent = usePlayer((s) => s.recent);
  const [view, setView] = useState<"home" | "favorites" | "recent">("home");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "favorites") setView("favorites");
    if (params.get("view") === "recent") setView("recent");
  }, []);
  useEffect(() => {
    let alive = true;
    Promise.all([audius.trending(12), audius.latest(8)]).then(([a, b]) => {
      if (alive) { setTrending(a ?? []); setLatest(b ?? []); }
    }).catch((e: Error) => { if (alive) setError(e.message); }).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);
  const title = view === "favorites" ? "Your favorites" : view === "recent" ? "Recently played" : "A world of sound";
  const selected = view === "favorites" ? favorites : recent;
  return <div className="home-page">
    <section className="hero-panel">
      <div className="hero-noise"/>
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> SOUND WITHOUT BORDERS</div>
        <h1>Find your<br/><em>frequency.</em></h1>
        <p>A quieter place to discover your next favorite sound. Explore beyond the algorithm.</p>
        <Link href="/search" className="hero-cta">Explore music <ArrowUpRight size={17}/></Link>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-disc"><div className="disc-grooves"/><div className="disc-center"><span>n.</span></div></div><div className="hero-art-caption">NOCTRA / 001</div></div>
      <div className="hero-index">01 <span>/</span> 04</div>
    </section>

    {view !== "home" ? <section className="section-block">
      <div className="section-heading"><div><div className="eyebrow">YOUR LISTENING SPACE</div><h2>{title}</h2></div><span className="section-count">{selected.length} TRACKS</span></div>
      {selected.length ? <div className="track-list">{selected.map((track, i) => <TrackRow key={track.id} track={track} index={i} list={selected}/>)}</div> : <div className="empty-state"><Headphones size={26}/><h3>Nothing here yet</h3><p>Play a track or save something you love.</p><Link href="/search">Discover music <ArrowUpRight size={15}/></Link></div>}
    </section> : <>
      <section className="section-block">
        <div className="section-heading"><div><div className="eyebrow">CURATED BY THE COMMUNITY</div><h2>Trending now<span className="red-period">.</span></h2></div><Link href="/search?sort=trending" className="text-link">View all <ChevronRight size={16}/></Link></div>
        {loading ? <div className="card-grid">{Array.from({length:6}).map((_,i)=><div className="skeleton-card" key={i}><div/><span/><i/></div>)}</div> : error ? <div className="inline-error">{error} <button onClick={() => location.reload()}>Retry</button></div> : trending.length ? <div className="card-grid">{trending.slice(0,6).map((track)=><TrackCard key={track.id} track={track} list={trending}/>)}</div> : <div className="empty-inline">No trending tracks were returned by Audius.</div>}
      </section>
      <section className="section-block">
        <div className="section-heading"><div><div className="eyebrow">FRESHLY RELEASED</div><h2>New arrivals<span className="red-period">.</span></h2></div><Link href="/search" className="text-link">Discover more <ChevronRight size={16}/></Link></div>
        {loading ? <div className="card-grid">{Array.from({length:4}).map((_,i)=><div className="skeleton-card" key={i}><div/><span/><i/></div>)}</div> : <div className="card-grid">{latest.slice(0,4).map((track)=><TrackCard key={track.id} track={track} list={latest}/>)}</div>}
      </section>
      <section className="closing-note"><div className="closing-icon"><Sparkles size={20}/></div><div><span className="eyebrow">STAY CURIOUS</span><h3>There’s always another sound<br/>worth finding.</h3></div><Link href="/search" className="round-arrow"><ArrowUpRight/></Link></section>
    </>}
    <div className="footer-note"><span>NOCTRA © 2026</span><span>POWERED BY THE OPEN AUDIO PROTOCOL <Disc3 size={13}/></span></div>
  </div>;
}
