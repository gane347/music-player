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
    filename: p.filename,
    duration: toSeconds(p.length),
    instruments: p.instruments?.split(",").map((i) => i.trim()) ?? [],
    genre: p.genre ?? null,
    bpm: p.bpm ? Number(p.bpm) : null,
    description: p.description ?? null,
    moods: p.feel?.split(",").map((m) => m.trim()) ?? [],
    uploaded: p.uploaded ?? null,
    isrc: p.isrc,
    collection: p.collection ?? null,
    sheetmusic: p.sheetmusic ?? null,
    video: p.video ?? null,
    itunes: p.itunes ?? null,
    filmmusicURL: p.filmmusicURL ?? null,
    src: p.url,
    license: p.license ?? null,
    credit: p.credit ?? null,
  }));
}
