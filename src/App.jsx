import React, { useState } from 'react'
import Doc from './components/Doc'
import Navbar from './components/Navbar'
import Macwindow from './components/windows/Macwindow'
import Github from './components/windows/Github'
import Notes from './components/windows/Notes'
import Resume from './components/windows/Resume'
import Spotify from './components/windows/Spotify'
import Cli from './components/windows/Cli'
import { resume } from 'react-dom/server'

const App = () => {

  const [windowState, setWindowState] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false
  })

  return (
    <main>

      <Navbar />
      <Doc windowState={windowState} setWindowState={setWindowState} />

      { windowState.github && <Github windowName="github" windowState={windowState} setWindowState={setWindowState} />}
      { windowState.note && <Notes windowName="note" windowState={windowState} setWindowState={setWindowState} />}
      { windowState.resume && <Resume windowName="resume" windowState={windowState} setWindowState={setWindowState} />}
      { windowState.spotify && <Spotify windowName="spotify" windowState={windowState} setWindowState={setWindowState} />}
      { windowState.cli && <Cli windowName="cli" windowState={windowState} setWindowState={setWindowState} />}

    </main>
  )
}

export default App
