"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, Play } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { audius, type AudiusUser, type Track } from "@/lib/audius";
import { TrackRow } from "@/components/track-row";
export default function ArtistPage() {
  const {id}=useParams<{id:string}>(); const [artist,setArtist]=useState<AudiusUser|null>(null);
  const [tracks,setTracks]=useState<Track[]>([]); const [error,setError]=useState("");
  useEffect(()=>{Promise.all([audius.artist(id),audius.artistTracks(id)]).then(([a,b])=>{setArtist(a);setTracks(b||[]);}).catch(e=>setError(e.message));},[id]);
  if(error)return <div className="empty-state"><h3>Artist unavailable</h3><p>{error}</p><Link href="/">Return home</Link></div>;
  if(!artist)return <div className="detail-loading"/>;
  const avatar=artist.profile_picture?.["480x480"]||artist.profile_picture?.["150x150"];
  return <div className="artist-page"><Link href="/" className="back-link"><ArrowLeft size={16}/> Back to listening</Link>
    <section className="artist-hero"><div className="artist-avatar">{avatar&&<Image src={avatar} alt="" fill sizes="190px" unoptimized/>}</div><div><div className="eyebrow">ARTIST PROFILE</div><h1>{artist.name||artist.handle}</h1><p>@{artist.handle}</p><button className="hero-cta" onClick={()=>tracks[0]&&import("@/store/player").then(({usePlayer})=>usePlayer.getState().playTrack(tracks[0],tracks))}><Play size={16} fill="currentColor"/> Play top track</button></div></section>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">FROM THE ARTIST</div><h2>Tracks<span className="red-period">.</span></h2></div><span className="section-count">{tracks.length} TRACKS</span></div><div className="track-list">{tracks.map((track,i)=><TrackRow key={track.id} track={track} index={i} list={tracks}/>)}</div></section>
  </div>;
}
