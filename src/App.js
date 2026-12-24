import './App.css';
import Player from './component/Player';
import SongBrowser from './component/SongBrowser';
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
      <Player song={current} onEnded={playNext} />

      <SongBrowser
        songs={songs}
        currentId={current?.id}
        onSelect={(id) => setIndex(songs.findIndex((s) => s.id === id))}
      />

    </div>
  );
}

export default App;
