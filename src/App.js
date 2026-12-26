import './App.css';
import Player from './component/Player';
import SongBrowser from './component/SongBrowser';
import { getSongs } from "./songs";
import { useEffect, useState } from 'react';

function App() {
  const [songs, setSongs] = useState([]);
  const [index, setIndex] = useState(null);
  const [queue, setQueue] = useState([]);
  const [playlist, setPlaylist] = useState([]);
  const [lastId, setLastId] = useState(null);

  useEffect(() => {
    getSongs().then(setSongs).catch(console.error);
  }, []);

  const playSong = (id) => setIndex(songs.findIndex((s) => s.id === id));

  const current = index === null ? null : songs[index];

  const addNext = (id) => setQueue((q) => [id, ...q]);

  const selectSong = (id, visible) => {
    setPlaylist(visible);
    setLastId(id);
    playSong(id);
  };

  const step = (direction) => {
    const list = playlist.length ? playlist : songs;
    if (!list.length) return;
    const position = list.findIndex((s) => s.id === lastId);
    const next = list[(position + direction + list.length) % list.length];
    setLastId(next.id);
    playSong(next.id);
  };

  const playNext = () => {
    if (queue.length === 0) return step(1);
    playSong(queue[0]);
    setQueue(queue.slice(1));
  };

  const playPrevious = () => step(-1);

  return (
    <div className="App">
      <Player song={current} onEnded={playNext} onPlayPrevious={playPrevious} onPlayNext={playNext}/>

      <SongBrowser
        songs={songs}
        currentId={current?.id}
        onSelect={selectSong}
        onPlayNext={addNext}
      />

    </div>
  );
}

export default App;
