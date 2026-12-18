
"use client";

import Link from "next/link";
import { ArrowUpRight, Headphones } from "lucide-react";
import { TrackRow } from "@/components/track-row";
import { usePlayer } from "@/store/player";

type CollectionType = "favorites" | "recent" | "queue";

const config = {
  favorites: {
    eyebrow: "YOUR PERSONAL LIBRARY",
    title: "Your favorites",
    description: "The sounds you want to keep close.",
    emptyTitle: "No favorites yet",
    emptyText: "Save tracks you love and they will appear here.",
  },
  recent: {
    eyebrow: "YOUR LISTENING HISTORY",
    title: "Recently played",
    description: "Pick up right where you left off.",
    emptyTitle: "Nothing played yet",
    emptyText: "Your listening history will appear here.",
  },
  queue: {
    eyebrow: "UP NEXT",
    title: "Your queue",
    description: "The tracks waiting for their moment.",
    emptyTitle: "Your queue is empty",
    emptyText: "Add tracks to your queue to see them here.",
  },
};

export function TrackCollection({
  type,
}: {
  type: CollectionType;
}) {
  const tracks = usePlayer((state) =>
    type === "favorites"
      ? state.favorites
      : type === "recent"
        ? state.recent
        : state.queue
  );

  const content = config[type];

  return (
    <div className="collection-page">
      <div className="eyebrow">{content.eyebrow}</div>

      <div className="section-heading collection-heading">
        <div>
          <h1>{content.title}<span className="red-period">.</span></h1>
          <p className="page-intro">{content.description}</p>
        </div>

        <span className="section-count">
          {tracks.length} TRACKS
        </span>
      </div>

      {tracks.length > 0 ? (
        <div className="track-list">
          {tracks.map((track, index) => (
            <TrackRow
              key={`${type}-${track.id}`}
              track={track}
              index={index}
              list={tracks}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Headphones size={28} />
          <h3>{content.emptyTitle}</h3>
          <p>{content.emptyText}</p>
          <Link href="/search">
            Discover music <ArrowUpRight size={15} />
          </Link>
        </div>
      )}
    </div>
  );
}
