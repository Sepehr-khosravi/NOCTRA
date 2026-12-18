"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Heart, ListMusic, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { artistName, artwork, formatTime } from "@/lib/audius";
import { usePlayer } from "@/store/player";
export function Player() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const current = usePlayer((s) => s.current);
  const playing = usePlayer((s) => s.playing);
  const volume = usePlayer((s) => s.volume);
  const setPlaying = usePlayer((s) => s.setPlaying);
  const setVolume = usePlayer((s) => s.setVolume);
  const next = usePlayer((s) => s.next);
  const previous = usePlayer((s) => s.previous);
  const toggle = usePlayer((s) => s.toggle);
  const toggleFavorite = usePlayer((s) => s.toggleFavorite);
  const liked = usePlayer((s) => current ? s.favorites.some((t) => t.id === current.id) : false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    audio.src = `/api/audius/tracks/${encodeURIComponent(current.id)}/stream`;
    audio.volume = volume;
    if (playing) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [current?.id, playing, setPlaying, volume, current]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const update = () => { setTime(audio.currentTime || 0); setDuration(audio.duration || 0); };
    const ended = () => next();
    const error = () => setPlaying(false);
    audio.addEventListener("timeupdate", update);
    audio.addEventListener("loadedmetadata", update);
    audio.addEventListener("ended", ended);
    audio.addEventListener("error", error);
    return () => { audio.removeEventListener("timeupdate", update); audio.removeEventListener("loadedmetadata", update); audio.removeEventListener("ended", ended); audio.removeEventListener("error", error); };
  }, [next, setPlaying]);

  const seek = (value: number) => { if (audioRef.current && duration) audioRef.current.currentTime = value; setTime(value); };
  const cover = current ? artwork(current, "150x150") : "";
  return <>
    <audio ref={audioRef} preload="metadata"/>
    <footer className="player-bar">
      <div className="now-playing">
        {cover ? <Image src={cover} alt="" width={52} height={52} unoptimized/> : <div className="player-placeholder"><ListMusic size={20}/></div>}
        <div className="now-meta">{current ? <><div className="now-title">{current.title}</div><div className="now-artist">{artistName(current)}</div></> : <><div className="now-title">Nothing playing</div><div className="now-artist">Find a sound for this moment</div></>}</div>
        {current && <button className={`icon-button player-heart ${liked ? "liked" : ""}`} onClick={() => toggleFavorite(current)} aria-label="Favorite"><Heart size={17} fill={liked ? "currentColor" : "none"}/></button>}
      </div>
      <div className="player-center">
        <div className="player-controls">
          <button className="control-button" onClick={previous} aria-label="Previous"><SkipBack size={18} fill="currentColor"/></button>
          <button className="main-play" onClick={() => current ? toggle() : undefined} disabled={!current} aria-label={playing ? "Pause" : "Play"}>{playing ? <Pause size={18} fill="currentColor"/> : <Play size={18} fill="currentColor"/>}</button>
          <button className="control-button" onClick={next} aria-label="Next"><SkipForward size={18} fill="currentColor"/></button>
        </div>
        <div className="progress-line"><span>{formatTime(time)}</span><input aria-label="Playback position" type="range" min="0" max={duration || 100} value={Math.min(time, duration || 100)} onChange={(e) => seek(Number(e.target.value))}/><span>{formatTime(duration)}</span></div>
      </div>
      <div className="player-extra">
        <button className="control-button" aria-label="Queue"><ListMusic size={19}/></button>
        <button className="control-button" onClick={() => setMuted((v) => !v)} aria-label="Mute">{muted ? <VolumeX size={18}/> : <Volume2 size={18}/>}</button>
        <input aria-label="Volume" className="volume-range" type="range" min="0" max="1" step=".01" value={muted ? 0 : volume} onChange={(e) => {setVolume(Number(e.target.value)); setMuted(false); if (audioRef.current) audioRef.current.volume = Number(e.target.value);}}/>
      </div>
    </footer>
  </>;
}
