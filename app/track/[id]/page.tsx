"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, Heart, Play, Share2 } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { audius, artistName, artwork, formatTime, type Track } from "@/lib/audius";
import { usePlayer } from "@/store/player";
export default function TrackPage() {
  const { id } = useParams<{id:string}>();
  const [track,setTrack]=useState<Track|null>(null); const [error,setError]=useState("");
  const playTrack=usePlayer(s=>s.playTrack); const toggleFavorite=usePlayer(s=>s.toggleFavorite);
  const liked=usePlayer(s=>track ? s.favorites.some(t=>t.id===track.id) : false);
  useEffect(()=>{audius.track(id).then(setTrack).catch(e=>setError(e.message));},[id]);
  if(error) return <div className="empty-state"><h3>Track unavailable</h3><p>{error}</p><Link href="/">Return home</Link></div>;
  if(!track) return <div className="detail-loading"/>;
  const cover=artwork(track,"1000x1000");
  return <div className="detail-page"><Link href="/" className="back-link"><ArrowLeft size={16}/> Back to listening</Link>
    <section className="track-detail">
      <div className="detail-cover">{cover&&<Image src={cover} alt="" fill sizes="(max-width: 700px) 80vw, 360px" unoptimized/>}</div>
      <div className="detail-copy"><div className="eyebrow">TRACK / {track.genre || "AUDIO"}</div><h1>{track.title}</h1><Link href={track.user?.id?`/artist/${track.user.id}`:"#"} className="detail-artist">{artistName(track)}</Link>
        <div className="detail-stats"><span>{formatTime(track.duration)}</span><span>{(track.play_count||0).toLocaleString()} PLAYS</span></div>
        <div className="detail-actions"><button className="hero-cta" onClick={()=>playTrack(track)}><Play size={16} fill="currentColor"/> Play track</button><button className={`outline-action ${liked?"liked":""}`} onClick={()=>toggleFavorite(track)}><Heart size={17} fill={liked?"currentColor":"none"}/></button><button className="outline-action" onClick={()=>navigator.clipboard?.writeText(location.href)}><Share2 size={17}/></button></div>
      </div>
    </section>
    {track.description&&<section className="description-block"><div className="eyebrow">ABOUT THIS TRACK</div><p>{track.description}</p></section>}
  </div>;
}
