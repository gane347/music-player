import { useEffect, useState } from "react"; 
import useSound from "use-sound"; // for handling the sound
import { AiFillPlayCircle, AiFillPauseCircle } from "react-icons/ai"; // icons for play and pause
import { BiSkipNext, BiSkipPrevious } from "react-icons/bi"; // icons for next and previous track
import { IconContext } from "react-icons"; // for customazing the icons
import "./Player.css";

export default function Player({ song, onEnded, onPlayPrevious, onPlayNext }) {
    const emptySong = { title: "", artist: "", src: "", instruments: [], genre: "", bpm: "", description: "", uploaded: "", credit: "" };
    if (!song) song = emptySong;

    const [isPlaying, setIsPlaying] = useState(false);
    const [play, { pause, duration, sound }] = useSound(song.src, { onEnded });
    const [currTime, setCurrTime] = useState({
        min: "0",
        sec: "0",
    }); // current position of the audio in minutes and seconds

    const [seconds, setSeconds] = useState(); // current position of the audio in seconds
    const time = {
        min: Math.floor(duration / 60 / 1000),
        sec: Math.floor((duration / 1000) % 60),
    }; // total duration of the audio in minutes and seconds

    useEffect(() => {
        const interval = setInterval(() => {
        if (sound) {
            setSeconds(sound.seek([])); // setting the seconds state with the current state
            const min = Math.floor(sound.seek([]) / 60);
            const sec = Math.floor(sound.seek([]) % 60);
            setCurrTime({
            min,
            sec,
            });
        }
        }, 1000);
        return () => clearInterval(interval);
    }, [sound]);

    const playingButton = () => {
    if (isPlaying) {
        pause(); // this will pause the audio
        setIsPlaying(false);
    } else {
        play(); // this will play the audio
        setIsPlaying(true);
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
                    {formatTime(currTime.min, currTime.sec)}
                </p>
                <p>
                    {formatTime(time.min, time.sec)}
                </p>
                </div>
                <input
                type="range"
                min="0"
                max={duration / 1000}
                default="0"
                value={seconds}
                className="timeline"
                onChange={(e) => {
                    sound.seek([e.target.value]);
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
        </div>
    );
}
