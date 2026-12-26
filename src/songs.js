const BASE = "https://incompetech.com/music/royalty-free";

const toSeconds = (time = "") =>
  time.split(":").reduce((total, part) => total * 60 + Number(part), 0);

export async function getSongs(signal) {
  const res = await fetch(`${process.env.PUBLIC_URL}/pieces.json`, { signal });
  if (!res.ok) throw new Error(`Could not load songs (${res.status})`);
  const pieces = await res.json();

  return pieces.map((p) => ({
    id: p.isrc,
    title: p.title,
    artist: "Kevin MacLeod",
    src: `${BASE}/mp3-royaltyfree/${encodeURIComponent(p.filename)}`,
    duration: toSeconds(p.length),
    moods: p.feel?.split(",").map((m) => m.trim()) ?? [],
    bpm: p.bpm ? Number(p.bpm) : null,
    genre: p.genre ?? null,
    instruments: p.instruments?.split(",").map((i) => i.trim()) ?? [],
  }));
}
