import React from 'react'
import './nav.scss'
import DateTime from './DateTime'

const Navbar = () => {
    return (
        <div className='nav-bar'>

            <div className='left'>

                <div className="apple-icon">
                    <img src="./nav-icons/apple.svg" alt="" />
                </div>

                <div className="nav-items">
                    <p>Mradul Bahdoria</p>
                </div>

                <div className="nav-items">
                    <p>File</p>
                </div>

                <div className="nav-items">
                    <p>Window</p>
                </div>

                <div className="nav-items">
                    <p>Terminal</p>
                </div>

            </div>

            <div className='right'>

                <div className="wifi-icon">
                    <img src="./nav-icons/wifi.svg" alt="" />
                </div>

                <div className="nav-items">
                    <DateTime />
                </div>
            </div>

        </div>
    )
}

export default Navbar
