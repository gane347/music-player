import './App.css';
import Player from './component/Player';
import { getSongs } from "./songs";
import { useEffect, useState } from 'react';

function App() {
  const [songs, setSongs] = useState([]);
  const [index, setIndex] = useState(null);

  useEffect(() => {
    getSongs().then(setSongs).catch(console.error);
  }, []);

  const current = index === null ? null : songs[index];
  const playNext = () => setIndex((i) => (i + 1) % songs.length);

  return (
    <div className="App">
      <ul>
        {songs.map((song, i) => (
          <li key={song.id}>
            <button onClick={() => setIndex(i)}>
              {song.title}
            </button>
          </li>
        ))}
      </ul>

      {current && <Player song={current} onEnded={playNext} />}
    </div>
  );
}

export default App;
