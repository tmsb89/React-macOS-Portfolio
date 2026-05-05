import React from 'react'
import Macwindow from './Macwindow'
import './spotify.scss'

const Spotify = ({windowname, setWindowState}) => {
  return (
    <Macwindow windowName={windowname} setWindowState={setWindowState} >
      <div className="spotify-window">

        <iframe data-testid="embed-iframe" style={{ borderRadius: "12px", width:"100vw", height:"50rem" }}
          src="https://open.spotify.com/embed/playlist/37i9dQZF1EIXn6KPsdZzui?utm_source=generator"
          frameBorder="0" allowfullscreen=""
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; 
          picture-in-picture" loading="lazy">
        </iframe>
      </div>
    </Macwindow>
  )
}

export default Spotify
