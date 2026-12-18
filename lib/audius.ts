export type AudiusUser = {
  id: string; name?: string; handle?: string; profile_picture?: { "150x150"?: string; "480x480"?: string };
};
export type Track = {
  id: string; title: string; artwork?: { "150x150"?: string; "480x480"?: string; "1000x1000"?: string };
  user?: AudiusUser; duration?: number; genre?: string; mood?: string; play_count?: number;
  favorite_count?: number; permalink?: string; is_streamable?: boolean; description?: string;
};
type ApiResponse<T> = { data?: T; error?: string; message?: string };

async function request<T>(path: string, params?: Record<string, string | number | undefined>): Promise<T> {
  const url = new URL(`/api/audius/${path}`, window.location.origin);
  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  });
  const response = await fetch(url.toString());
  if (!response.ok) throw new Error(`Audius request failed (${response.status})`);
  const json = await response.json() as ApiResponse<T>;
  if (json.error) throw new Error(json.error);
  return json.data as T;
}

export const audius = {
  trending: (limit = 12) => request<Track[]>("tracks/trending", { limit, time: "week" }),
  latest: (limit = 12) => request<Track[]>("tracks/latest", { limit }),
  search: (query: string, limit = 24) => request<Track[]>("tracks/search", { query, limit }),
  track: (id: string) => request<Track>(`tracks/${encodeURIComponent(id)}`),
  artist: (id: string) => request<AudiusUser>(`users/${encodeURIComponent(id)}`),
  artistTracks: (id: string, limit = 20) => request<Track[]>(`users/${encodeURIComponent(id)}/tracks`, { limit }),
  streamUrl: (id: string) => `/api/audius/tracks/${encodeURIComponent(id)}/stream`,
};

export function artwork(track: Track, size: "150x150" | "480x480" | "1000x1000" = "480x480") {
  return track.artwork?.[size] ?? track.artwork?.["480x480"] ?? track.artwork?.["150x150"] ?? "";
}
export function artistName(track: Track) {
  return track.user?.name || track.user?.handle || "Unknown artist";
}
export function formatTime(seconds = 0) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  return `${mins}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}
