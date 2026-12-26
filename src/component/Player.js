import { useEffect, useRef, useState } from "react";
import { AiFillPlayCircle, AiFillPauseCircle } from "react-icons/ai"; // icons for play and pause
import { BiSkipNext, BiSkipPrevious } from "react-icons/bi"; // icons for next and previous track
import { IconContext } from "react-icons"; // for customazing the icons
import "./Player.css";

export default function Player({ song, onEnded, onPlayPrevious, onPlayNext }) {
    const emptySong = { title: "", artist: "", src: "", instruments: [], genre: "", bpm: "", description: "", uploaded: "", credit: "" };
    if (!song) song = emptySong;

    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const time = {
        min: Math.floor(duration / 60),
        sec: Math.floor(duration % 60),
    };

    useEffect(() => {
        audioRef.current?.pause();
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
    }, [song.src]);

    const playingButton = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (audio.paused) {
            audio.play().catch((error) => {
                console.error("Could not play the selected song:", error);
                setIsPlaying(false);
            });
        } else {
            audio.pause();
        }
    };

    function formatTime(minutes, seconds) {
        if (isNaN(minutes) || isNaN(seconds)) {
            return "0:00";
        }
        const secondsFormatted = seconds < 10 ? `0${seconds}` : seconds;
        return `${minutes}:${secondsFormatted}`;
    }

    return (
        <div className="component">
        <img
            className="musicCover"
            src={song === emptySong ? `https://placehold.co/200/DDDDDD/FFF?text=No+song+playing` : `https://picsum.photos/seed/${song.id}/200`}
            alt="music cover"
        />
        <div>
            <h3 className="title">{song.title}</h3>
            <p className="subTitle">{song.artist}</p>
        </div>
            <div>
                <div className="time">
                <p>
                    {formatTime(Math.floor(currentTime / 60), Math.floor(currentTime % 60))}
                </p>
                <p>
                    {formatTime(time.min, time.sec)}
                </p>
                </div>
                <input
                type="range"
                min="0"
                max={duration}
                value={currentTime}
                className="timeline"
                onChange={(e) => {
                    const nextTime = Number(e.target.value);
                    if (audioRef.current) audioRef.current.currentTime = nextTime;
                    setCurrentTime(nextTime);
                }}
                />
            </div>
        <div>
            <button className="playButton" onClick={onPlayPrevious}>
            <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
                <BiSkipPrevious />
            </IconContext.Provider>
            </button>
            {!isPlaying ? (
            <button className="playButton" onClick={playingButton}>
                <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
                <AiFillPlayCircle />
                </IconContext.Provider>
            </button>
            ) : (
            <button className="playButton" onClick={playingButton}>
                <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
                <AiFillPauseCircle />
                </IconContext.Provider>
            </button>
            )}
            <button className="playButton" onClick={() => onPlayNext(song.id)}>
            <IconContext.Provider value={{ size: "3em", color: "#27AE60" }}>
                <BiSkipNext />
            </IconContext.Provider>
            </button>
        </div>
        {(song !== emptySong) && (
            <> 
                <hr />
                <div className="songInfo">
                        <p> {song.description} </p>
                        <p> uploaded: {song.uploaded} </p>
                        <p> genre: {song.genre} </p>
                        <p> bpm: {song.bpm} </p>
                        <p> instruments: {song.instruments.join(", ")} </p>
                        <p className="credit"> {song.credit} </p>
                </div>
            </>
            )
        }
        <audio
            ref={audioRef}
            src={song.src || undefined}
            preload="metadata"
            onLoadedMetadata={(e) => {
                const loadedDuration = e.currentTarget.duration;
                setDuration(Number.isFinite(loadedDuration) ? loadedDuration : 0);
            }}
            onDurationChange={(e) => {
                const loadedDuration = e.currentTarget.duration;
                setDuration(Number.isFinite(loadedDuration) ? loadedDuration : 0);
            }}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={onEnded}
            onError={(e) => {
                if (e.currentTarget.error) {
                    console.error("Could not load the selected song:", song.src, e.currentTarget.error);
                }
                setIsPlaying(false);
            }}
        />
        </div>
    );
}
