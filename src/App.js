import './App.css';
import Player from './component/Player';
import DotGrid from './component/reactbits/DotGrid';
import WarpText from './component/reactbits/WarpText';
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
      <div className="background">
        <DotGrid />
      </div>
      <div className="content">
        <div>
          <WarpText
            text="Kevin MacLeod's music explorer"
            warpStrength={0.08}
            warpScale={1.2}
            speed={100}
            lens="bulge"
            pointerInfluence={0.3}
            pointerStrength={0.13}
            refraction={0.01}
            chromatic={0.25}
            idleDrift={0.2}
            ripple={false}
            clickRipple
            intro={false}
            fontSize={116}
            fontWeight={800}
            fontFamily="inherit"
            letterSpacing="-0.06em" 
          />
          <Player song={current} onEnded={playNext} onPlayPrevious={playPrevious} onPlayNext={playNext} />
        </div>
        <SongBrowser
          songs={songs}
          currentId={current?.id}
          onSelect={selectSong}
          onPlayNext={addNext}
        />
      </div>
    </div>
  );
}

export default App;
