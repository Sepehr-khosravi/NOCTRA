"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, Play } from "lucide-react";
import { artistName, artwork, formatTime, type Track } from "@/lib/audius";
import { usePlayer } from "@/store/player";
export function TrackRow({ track, index, list }: { track: Track; index: number; list: Track[] }) {
  const playTrack = usePlayer((s) => s.playTrack);
  const toggleFavorite = usePlayer((s) => s.toggleFavorite);
  const liked = usePlayer((s) => s.favorites.some((t) => t.id === track.id));
  const cover = artwork(track, "150x150");
  return <div className="track-row">
    <button className="row-index" aria-label={`Play track ${index + 1}`} onClick={() => playTrack(track, list)}><span>{String(index + 1).padStart(2, "0")}</span><Play size={15} fill="currentColor"/></button>
    <div className="row-cover">{cover ? <Image src={cover} alt="" fill sizes="48px" unoptimized/> : <div/>}</div>
    <div className="row-info"><Link href={`/track/${track.id}`} className="track-title">{track.title}</Link><Link href={track.user?.id ? `/artist/${track.user.id}` : "#"} className="track-artist">{artistName(track)}</Link></div>
    <span className="row-genre">{track.genre || "Electronic"}</span>
    <span className="row-duration">{formatTime(track.duration)}</span>
    <button className={`icon-button ${liked ? "liked" : ""}`} onClick={() => toggleFavorite(track)} aria-label="Favorite"><Heart size={17} fill={liked ? "currentColor" : "none"}/></button>
  </div>;
}
