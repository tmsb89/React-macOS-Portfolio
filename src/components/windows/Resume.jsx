import React from 'react'
import Macwindow from './Macwindow'
import './resume.scss'

const Resume = ({windowName, windowState, setWindowState}) => {
  return (
    <Macwindow windowName={windowName} windowState={windowState} setWindowState={setWindowState} >
        <div className="resume-window">
            <iframe src="/resume.pdf" frameborder="0"></iframe>
        </div>
    </Macwindow>
  )
}

export default Resume
