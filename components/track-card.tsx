"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, MoreHorizontal, Play } from "lucide-react";
import { artistName, artwork, type Track } from "@/lib/audius";
import { usePlayer } from "@/store/player";
export function TrackCard({ track, list }: { track: Track; list?: Track[] }) {
  const playTrack = usePlayer((s) => s.playTrack);
  const addQueue = usePlayer((s) => s.addQueue);
  const toggleFavorite = usePlayer((s) => s.toggleFavorite);
  const favorites = usePlayer((s) => s.favorites);
  const liked = favorites.some((item) => item.id === track.id);
  const cover = artwork(track);
  return <article className="track-card">
    <div className="cover-wrap">
      {cover ? <Image src={cover} alt="" fill sizes="(max-width: 700px) 45vw, 190px" unoptimized/> : <div className="cover-fallback"><Play/></div>}
      <button className="cover-play" aria-label={`Play ${track.title}`} onClick={() => playTrack(track, list)}><Play size={19} fill="currentColor"/></button>
      <button className={`cover-like ${liked ? "liked" : ""}`} aria-label="Toggle favorite" onClick={() => toggleFavorite(track)}><Heart size={17} fill={liked ? "currentColor" : "none"}/></button>
      <button
        className="cover-queue"
        aria-label="Add to queue"
        title="Add to queue"
        onClick={() => addQueue(track)}
      >
        <MoreHorizontal size={18} />
      </button>
    </div>
    <div className="track-card-meta">
      <Link href={`/track/${track.id}`} className="track-title">{track.title}</Link>
      <Link href={track.user?.id ? `/artist/${track.user.id}` : "#"} className="track-artist">{artistName(track)}</Link>
    </div>
  </article>;
}
