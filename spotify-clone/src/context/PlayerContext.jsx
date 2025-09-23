import { createContext, useEffect, useRef, useState } from "react";
// import { songsData } from "../assets/assets";
import axios from 'axios'

export const PlayerContext = createContext();

const PlayerContextProvider = (props) => {

    const audioRef = useRef();
    const seekBg = useRef();
    const seekBar = useRef();
    const url = 'http://localhost:5000'

    const [songsData, setSongsData] = useState([]);
    const [albumsData,setAlbumData] = useState([]);
    const [track, setTrack] = useState(null);
    const [playStatus, setPlayStatus] = useState(false);
    const [time, setTime] = useState({
        currentTime: {
            second: 0,
            minute: 0
        },
        totalTime: {
            second: 0,
            minute: 0
        }
    })


    const play = () => {
        audioRef.current.play();
        setPlayStatus(true)
    }

    const pause = () => {
        audioRef.current.pause();
        setPlayStatus(false);
    }

    const playWithId = async (id) => {
        if (songsData && songsData.length > 0) {
            const selectedSong = songsData.find((item) => id === item._id);
            if (selectedSong) {
                setTrack(selectedSong);
                if (audioRef.current) {
                    await audioRef.current.play();
                    setPlayStatus(true);
                }
            }
        }
    }

    const previous = async () => {
        if (songsData && songsData.length > 0 && track) {
            const currentIndex = songsData.findIndex(item => track._id === item._id);
            if (currentIndex > 0) {
                setTrack(songsData[currentIndex - 1]);
                if (audioRef.current) {
                    await audioRef.current.play();
                    setPlayStatus(true);
                }
            }
        }
    }

    const next = async () => {
        if (songsData && songsData.length > 0 && track) {
            const currentIndex = songsData.findIndex(item => track._id === item._id);
            if (currentIndex < songsData.length - 1) {
                setTrack(songsData[currentIndex + 1]);
                if (audioRef.current) {
                    await audioRef.current.play();
                    setPlayStatus(true);
                }
            }
        }
    }

    const seekSong = async (e) => {
        if (audioRef.current && seekBg.current) {
            audioRef.current.currentTime = ((e.nativeEvent.offsetX / seekBg.current.offsetWidth) * audioRef.current.duration)
        }
    }

    const getSongsData = async () => {
        try {
            const response = await axios.get(`${url}/api/song/list`);
            console.log('Songs response:', response.data);
            if (response.data && response.data.songs && response.data.songs.length > 0) {
                setSongsData(response.data.songs);
                setTrack(response.data.songs[0]);
            } else {
                console.log('No songs found in response');
            }
        } catch (error) {
            console.error('Error fetching songs:', error);
        }
    }

    const getAlbumsData = async () => {
        try {
            const response = await axios.get(`${url}/api/album/list`);
            console.log('Albums response:', response.data);
            if (response.data && response.data.albums) {
                setAlbumData(response.data.albums);
            } else {
                console.log('No albums found in response');
            }
        } catch (error) {
            console.error('Error fetching albums:', error);
        }
    }

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.ontimeupdate = () => {
                if (audioRef.current && seekBar.current) {
                    seekBar.current.style.width = (Math.floor(audioRef.current.currentTime / audioRef.current.duration * 100)) + "%";
                    setTime({
                        currentTime: {
                            second: Math.floor(audioRef.current.currentTime % 60),
                            minute: Math.floor(audioRef.current.currentTime / 60)
                        },
                        totalTime: {
                            second: Math.floor(audioRef.current.duration % 60),
                            minute: Math.floor(audioRef.current.duration / 60)
                        }
                    })
                }
            }
        }
    }, [audioRef])

    useEffect(() => { 

        getSongsData()
        getAlbumsData()

     }, [])

    const contextValue = {
        audioRef,
        seekBar,
        seekBg,
        track, setTrack,
        playStatus, setPlayStatus,
        time, setTime,
        play, pause,
        playWithId,
        previous, next,
        seekSong,
        songsData,albumsData
    }

    return (
        <PlayerContext.Provider value={contextValue}>
            {props.children}
        </PlayerContext.Provider>
    )

}

export default PlayerContextProvider;