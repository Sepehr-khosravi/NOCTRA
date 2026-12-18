
"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  AudioLines,
  Disc3,
  Guitar,
  Headphones,
  Radio,
  Waves,
} from "lucide-react";

const genres = [
  {
    name: "Electronic",
    description: "Synthetic sounds and new dimensions.",
    icon: AudioLines,
    query: "Electronic",
  },
  {
    name: "Ambient",
    description: "Atmosphere for quiet moments.",
    icon: Waves,
    query: "Ambient",
  },
  {
    name: "Hip-Hop",
    description: "Beats, rhythm and expression.",
    icon: Radio,
    query: "Hip Hop",
  },
  {
    name: "Indie",
    description: "Independent sounds and new voices.",
    icon: Guitar,
    query: "Indie",
  },
  {
    name: "Jazz",
    description: "Improvisation without boundaries.",
    icon: Disc3,
    query: "Jazz",
  },
  {
    name: "House",
    description: "Grooves made for movement.",
    icon: Headphones,
    query: "House",
  },
  {
    name: "Classical",
    description: "Timeless compositions.",
    icon: Disc3,
    query: "Classical",
  },
  {
    name: "Experimental",
    description: "Unexpected sounds and ideas.",
    icon: Waves,
    query: "Experimental",
  },
];

export default function GenresPage() {
  return (
    <div className="genres-page">
      <div className="eyebrow">EXPLORE BY FEELING</div>

      <h1>
        Find your genre<span className="red-period">.</span>
      </h1>

      <p className="page-intro">
        Every genre opens a different world. Choose where to begin.
      </p>

      <div className="genre-grid">
        {genres.map((genre, index) => {
          const Icon = genre.icon;

          return (
            <Link
              key={genre.name}
              href={`/search?q=${encodeURIComponent(genre.query)}`}
              className="genre-card"
            >
              <div className="genre-card-top">
                <span>0{index + 1}</span>
                <ArrowUpRight size={18} />
              </div>

              <Icon size={28} className="genre-icon" />

              <div>
                <h2>{genre.name}</h2>
                <p>{genre.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
