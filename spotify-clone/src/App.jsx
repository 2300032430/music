import React, { useContext } from 'react'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import Display from './components/Display'
import { PlayerContext } from './context/PlayerContext'

const App = () => {

  const { audioRef, track, songsData } = useContext(PlayerContext);

  return (
    <div className='h-screen bg-black'>
      {
        songsData.length !== 0
          ? <>
            <div className='h-[90%] flex'>
              <Sidebar />
              <Display />
            </div>
            <Player />
          </>
          : <div className='h-screen flex items-center justify-center text-white'>
              <div className='text-center'>
                <h1 className='text-4xl font-bold mb-4'>Spotify Clone</h1>
                <p className='text-xl mb-8'>No songs available yet</p>
                <p className='text-gray-400'>Add songs using the admin panel at <span className='text-green-400'>http://localhost:5173</span></p>
              </div>
            </div>
      }

      <audio ref={audioRef} src={track?track.file:""} preload='auto'></audio>
    </div>
  )
}

export default App
