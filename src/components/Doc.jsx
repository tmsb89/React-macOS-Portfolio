import React from 'react'
import './doc.scss'
import { resume } from 'react-dom/server'

const Doc = ({windowState, setWindowState}) => {
  return (
    <div>
        <footer className='doc'>
            <div 
            onClick={()=>{setWindowState(state=>({...windowState, github: true}))}}
              className='icon github'><img src="/doc-icons/github.svg" alt="" /></div>

              <div
              onClick={()=>{window.open("https://workspace.google.com/intl/en_in/lp/calendar/?utm_source=Bing&utm_medium=cpc&utm_campaign=1713702-Workspace-DR-APAC-IN-en-Bing-BKWS-EXA-Hybrid-LV&utm_content=c-Hybrid+%7C+BKWS+-+EXA+%7C+Txt-Calendar-N/A-1844967558&utm_term=google%20calendar&gclid=d07352dcc45d17665a0e3b26f52ab1a1&gclsrc=3p.ds&msclkid=d07352dcc45d17665a0e3b26f52ab1a1", "_blank")}}
               className='icon calender'><img src="/doc-icons/calender.svg" alt="" /></div>
    
              <div 
              onClick={()=>{setWindowState(state=>({...windowState, cli: true}))}}
                className='icon cli'><img src="/doc-icons/cli.svg" alt="" /></div>

              <div 
              onClick={()=>{window.open("https://www.linkedin.com/in/mradul-bhadoria-456557342", "_blank" )}}
                className='icon link'><img src="/doc-icons/link.svg" alt="" /></div>
                
              <div
              onClick={() =>{window.open("https://mradulBhadoria@gmail.com", "_blank")}}
               className='icon mail'><img src="/doc-icons/mail.svg" alt="" /></div>

              <div
              onClick={()=>{setWindowState(state=>({...windowState, note: true}))}}
               className='icon note'><img src="/doc-icons/note.svg" alt="" /></div>

              <div
              onClick={()=>{setWindowState(state=>({...windowState, resume: true}))}}
               className='icon pdf'><img src="/doc-icons/pdf.svg" alt="" /></div>

              <div
              onClick={()=>{setWindowState(state=>({...windowState, spotify: true}))}}
               className='icon spotify'><img src="/doc-icons/spotify.svg" alt="" /></div>
        </footer>
    </div>
  )
}

export default Doc
