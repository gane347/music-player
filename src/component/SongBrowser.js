import { useState } from "react";
import "./SongBrowser.css";

const genreNames = {
    2: "African",
    3: "Blues",
    4: "Classical",
    5: "Contemporary",
    6: "Disco",
    7: "Electronica",
    8: "Funk",
    9: "Holiday",
    10: "Horror",
    11: "Jazz",
    12: "Latin",
    13: "Modern",
    15: "Polka",
    16: "Pop",
    18: "Reggae",
    19: "Rock",
    20: "Silent Film Score",
    21: "Ska",
    22: "Soundtrack",
    23: "Stings",
    24: "Unclassifiable",
    25: "World",
    26: "Urban",
};

export default function SongBrowser({ songs, currentId, onSelect }) {
    const [filter, setFilter] = useState("Genre");
    const [mood, setMood] = useState("All moods");
    const [genre, setGenre] = useState("All genres");
    const [instruments, setInstruments] = useState([]);

    const moods = ["All moods", ...[...new Set(songs.flatMap((s) => s.moods))].filter(Boolean).sort()];
    const genres = ["All genres", ...[...new Set(songs.map((s) => s.genre))].filter(Boolean).sort()];
    const instrumentList = ["All instruments", ...[...new Set(songs.flatMap((s) => s.instruments))].filter(Boolean).sort()];
    const visible = filter === "Genre"
        ? genre === "All genres"
            ? songs
            : songs.filter((s) => s.genre === genre)
        : filter === "Mood"
            ? mood === "All moods"
                ? songs
                : songs.filter((s) => s.moods.includes(mood))
            : filter === "Instruments"
                ? instruments.includes("All instruments")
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
            {g === "All genres" ? g : genreNames[g]}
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
            <button onClick={() => onSelect(song.id, visible)} aria-current={song.id === currentId}>
                {song.title}
            </button>
            </li>
        ))}
        </ul>
    </div>
    );
}