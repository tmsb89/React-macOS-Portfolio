import React from 'react'
import githubData from '../../assets/github.json'
import Macwindow from './Macwindow'
import './github.scss'

const Gitcard = ({ data = { id: 1, title: "", description: "", tags: [], image: "", demoLink: "", repoLink: "" } }) => {
    return <div className='card'>
        <img src={data.image} alt="jj" />
        <h1>{data.title}</h1>
        <p>{data.description}</p>

        <div className="tags">
            { 
                data.tags.map(tag=> <p className='tag'>{tag}</p>)
            }
        </div>

        <div className="urls">
            <a href={data.repoLink}>Repository</a>
            { data.demoLink && <a href={data.demoLink}>Demo Link</a>}
        </div>
    </div>
}


const Github = ({ windowName, windowState, setWindowState }) => {
    return (
        <Macwindow windowName={ windowName } windowState={ windowState } setWindowState={ setWindowState }>
            <div className='cards'>
                {githubData.map(project => {
                    return <Gitcard data={project} />
                })}
            </div>
        </Macwindow>
    )
}

export default Github
