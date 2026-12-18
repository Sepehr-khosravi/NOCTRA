 "use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Track } from "@/lib/audius";

type PlayerState = {
  current: Track | null; queue: Track[]; index: number; playing: boolean; volume: number;
  favorites: Track[]; recent: Track[];
  playTrack: (track: Track, list?: Track[]) => void;
  toggle: () => void; setPlaying: (playing: boolean) => void; setVolume: (volume: number) => void;
  next: () => void; previous: () => void; toggleFavorite: (track: Track) => void; addQueue: (track: Track) => void;
};
export const usePlayer = create<PlayerState>()(persist((set, get) => ({
  current: null, queue: [], index: 0, playing: false, volume: 0.8, favorites: [], recent: [],
  playTrack: (track, list) => {
    const queue = list?.length ? list : [track];
    const found = queue.findIndex((item) => item.id === track.id);
    set((state) => ({ current: track, queue, index: found >= 0 ? found : 0, playing: true, recent: [track, ...state.recent.filter((t) => t.id !== track.id)].slice(0, 30) }));
  },
  toggle: () => set((state) => ({ playing: !state.playing })),
  setPlaying: (playing) => set({ playing }),
  setVolume: (volume) => set({ volume }),
  next: () => {
    const { queue, index } = get();
    if (queue.length) {
      const nextIndex = (index + 1) % queue.length;
      const track = queue[nextIndex];
      set((state) => ({ index: nextIndex, current: track, playing: true, recent: [track, ...state.recent.filter((t) => t.id !== track.id)].slice(0, 30) }));
    }
  },
  previous: () => {
    const { queue, index } = get();
    if (queue.length) {
      const prevIndex = (index - 1 + queue.length) % queue.length;
      set({ index: prevIndex, current: queue[prevIndex], playing: true });
    }
  },
  toggleFavorite: (track) => set((state) => ({ favorites: state.favorites.some((t) => t.id === track.id) ? state.favorites.filter((t) => t.id !== track.id) : [track, ...state.favorites] })),
  addQueue: (track) => set((state) => ({ queue: [...state.queue, track] })),
}), { name: "noctra-player", partialize: (state) => ({ current: state.current, queue: state.queue, index: state.index, volume: state.volume, favorites: state.favorites, recent: state.recent }) as PlayerState }));
