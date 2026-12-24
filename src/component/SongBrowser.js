import { useState } from "react";
import "./SongBrowser.css";

export default function SongBrowser({ songs, currentId, onSelect }) {
    const [filter, setFilter] = useState("Genre");
    const [mood, setMood] = useState("All");
    const [genre, setGenre] = useState("All");
    const [instruments, setInstruments] = useState([]);

    const moods = ["All", ...[...new Set(songs.flatMap((s) => s.moods))].filter(Boolean).sort()];
    const genres = ["All", ...[...new Set(songs.map((s) => s.genre))].filter(Boolean).sort()];
    const instrumentList = ["All", ...[...new Set(songs.flatMap((s) => s.instruments))].filter(Boolean).sort()];
    const visible = filter === "Genre"
        ? genre === "All"
            ? songs
            : songs.filter((s) => s.genre === genre)
        : filter === "Mood"
            ? mood === "All"
                ? songs
                : songs.filter((s) => s.moods.includes(mood))
            : filter === "Instruments"
                ? instruments.includes("All")
                    ? songs
                    : songs.filter((s) => instruments.every((i) => s.instruments.includes(i)))
                : songs;

    return (
    <div className="song-browser">
        <div className="filters">
            <p>Filter by:</p>
            <button key={mood} onClick={() => setFilter("Mood")} aria-pressed={filter === "Mood"}> Mood </button>
            <button key={genre} onClick={() => setFilter("Genre")} aria-pressed={filter === "Genre"}> Genre </button>
            <button key={instruments} onClick={() => setFilter("Instruments")} aria-pressed={filter === "Instruments"}> Instruments </button>
        </div>

        <div className="moods">

        {filter === "Mood" && moods.map((m) => (
            <button key={m} onClick={() => setMood(m)} aria-pressed={m === mood}>
            {m}
            </button>
        ))}
        {filter === "Genre" && genres.map((g) => (
            <button key={g} onClick={() => setGenre(g)} aria-pressed={g === genre}>
            {g}
            </button>
        ))}
        {filter === "Instruments" && instrumentList.map((i) => (
            <button key={i} onClick={() => 
                instruments.includes(i) ? setInstruments(instruments.filter((inst) => inst !== i)) : setInstruments([...instruments, i])
            } aria-pressed={instruments.includes(i)}>
            {i}
            </button>
        ))}
        </div>

        <ul className="songs">
        {visible.map((song) => (
            <li key={song.id}>
            <button onClick={() => onSelect(song.id)} aria-current={song.id === currentId}>
                {song.title}
            </button>
            </li>
        ))}
        </ul>
    </div>
    );
}