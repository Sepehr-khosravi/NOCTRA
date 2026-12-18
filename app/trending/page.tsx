
"use client";

import { useEffect, useState } from "react";
import { TrendingUp, RefreshCw } from "lucide-react";
import { audius, type Track } from "@/lib/audius";
import { TrackRow } from "@/components/track-row";

export default function TrendingPage() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTracks() {
    setLoading(true);
    setError("");

    try {
      const result = await audius.trending(30);
      setTracks(result ?? []);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to load trending tracks."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTracks();
  }, []);

  return (
    <div className="trending-page">
      <div className="eyebrow">WHAT THE WORLD IS PLAYING</div>

      <div className="section-heading collection-heading">
        <div>
          <h1>
            Trending<span className="red-period">.</span>
          </h1>
          <p className="page-intro">
            Discover the tracks making waves across Audius.
          </p>
        </div>

        <button
          className="icon-button"
          onClick={loadTracks}
          disabled={loading}
          aria-label="Refresh trending tracks"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      <div className="search-meta">
        <span>{tracks.length} TRACKS</span>
        <span><TrendingUp size={14} /> TRENDING THIS WEEK</span>
      </div>

      {loading ? (
        <div className="track-list">
          {Array.from({ length: 8 }).map((_, index) => (
            <div className="row-skeleton" key={index} />
          ))}
        </div>
      ) : error ? (
        <div className="inline-error">
          {error}
          <button onClick={loadTracks}>Retry</button>
        </div>
      ) : tracks.length ? (
        <div className="track-list">
          {tracks.map((track, index) => (
            <TrackRow
              key={track.id}
              track={track}
              index={index}
              list={tracks}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <TrendingUp size={28} />
          <h3>No tracks available</h3>
          <p>There are no trending tracks to display right now.</p>
        </div>
      )}
    </div>
  );
}
