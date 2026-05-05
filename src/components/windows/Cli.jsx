import Macwindow from './Macwindow'
import TerminalModule from 'react-console-emulator'
import './cli.scss'

const Terminal = TerminalModule.default || TerminalModule

const commands = {
  about: {
    description: 'Short intro about me.',
    usage: 'about',
    fn: () =>
      "Hi, I am Mradul Bhadoria. I build frontend experiences with React, clean UI, and a little terminal energy."
  },
  skills: {
    description: 'List my technical skills.',
    usage: 'skills',
    fn: () =>
      [
        'Frontend: React, JavaScript, HTML, CSS, Sass',
        'Tools: Vite, Git, GitHub, npm',
        'Focus: responsive UI, component design, portfolio projects'
      ].join('\n')
  },
  projects: {
    description: 'Show featured portfolio projects.',
    usage: 'projects',
    fn: () =>
      [
        '1. mac-os portfolio - desktop style React portfolio',
        '2. notes app - simple markdown notes window',
        '3. github window - profile/project showcase',
        '4. spotify window - music inspired UI component'
      ].join('\n')
  },
  contact: {
    description: 'Show contact details.',
    usage: 'contact',
    fn: () =>
      [
        'Email: your.email@example.com',
        'GitHub: github.com/your-username',
        'LinkedIn: linkedin.com/in/your-username'
      ].join('\n')
  },
  resume: {
    description: 'Print a short resume summary.',
    usage: 'resume',
    fn: () =>
      [
        'Mradul Bhadoria',
        'Frontend Developer',
        'React, JavaScript, Sass, Vite',
        'Open the Resume window for the full version.'
      ].join('\n')
  },
  whoami: {
    description: 'Display the current terminal user.',
    usage: 'whoami',
    fn: () => 'mradulbhadoria'
  },
  echo: {
    description: 'Echo a passed string.',
    usage: 'echo <text>',
    fn: (...args) => args.join(' ')
  }
}

const welcomeMessage = [
  "Welcome to Mradul Bhadoria's portfolio terminal.",
  'Available commands:',
  'about     skills     projects',
  'contact   resume     whoami',
  'echo      help       clear',
  'Type a command and press Enter.'
]

const Cli = ({windowName, windowState, setWindowState}) => {
  return (
    <Macwindow windowName={windowName} windowState={windowState} setWindowState={setWindowState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={welcomeMessage}
          promptLabel="mradulbhadoria:~$"
          promptLabelStyle={{ color: '#00ff00' }}
        />
      </div>
    </Macwindow>
  )
}

export default Cli
