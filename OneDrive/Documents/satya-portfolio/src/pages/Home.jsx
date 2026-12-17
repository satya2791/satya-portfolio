import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
import Social from '../components/Social'
import ProjectCard from '../components/ProjectCard'
import { useTyping } from '../hooks/useReveal'
import { ROLES, RESUME, PROJECTS } from '../data'

const HIGHLIGHTS = [
  ['Frontend craft', 'Semantic HTML, responsive CSS and component-driven React — interfaces that stay clear at every screen size.'],
  ['AI in the browser', 'Learning how intelligent features actually fit into a product: APIs, async data and sensible fallbacks.'],
  ['Always learning', 'Working through Node.js, Express and REST APIs now, one small project at a time.'],
]

export default function Home() {
  const typed = useTyping(ROLES)
  return (
    <>
      <section className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sky mb-2 rv">Hello — I’m</p>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight rv"><span className="grad">Boddupalli Satya Valli</span></h1>
          <p className="text-xl md:text-2xl mt-4 h-9 rv"><span className="cur">{typed}</span></p>
          <p className="text-white/70 mt-4 max-w-lg rv">
            Eluru, Andhra Pradesh, India<br /><br />
            I’m a Computer Science and Engineering student specializing in CSM at BVRIT College of Engineering, Narsapur. I build interactive, user-friendly interfaces with React and JavaScript, and I’m currently expanding into backend development and AI-powered web experiences.
          </p>
          <div className="flex flex-wrap gap-3 mt-7 rv">
            <Link to="/projects" className="btn gbtn px-6 py-3 rounded-xl">View Projects</Link>
            <Link to="/contact" className="btn card px-6 py-3 rounded-xl">Contact Me</Link>
            <a href={RESUME} target="_blank" rel="noopener" className="btn card px-6 py-3 rounded-xl inline-flex gap-2 items-center"><Icon name="dl" size={18} /> Resume</a>
          </div>
          <div className="mt-7 rv"><Social /></div>
        </div>
        <div className="flex justify-center">
          <div className="flt p-1.5 rounded-3xl" style={{ background: 'linear-gradient(135deg,#A78BFA,#38BDF8)' }}>
            <img src="/satya.jpeg" alt="Portrait of Boddupalli Satya Valli" width="360" height="480" fetchPriority="high" className="rounded-3xl w-72 md:w-96 object-cover" style={{ aspectRatio: '3/4' }} />
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-20">
        {HIGHLIGHTS.map(([t, d]) => (
          <div key={t} className="card p-6 rv"><h2 className="font-semibold grad mb-2">{t}</h2><p className="text-white/70 text-sm">{d}</p></div>
        ))}
      </section>

      <section className="mt-20">
        <p className="text-sky text-sm rv">Selected work</p>
        <div className="flex flex-wrap justify-between items-end gap-3 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold rv">Things I’ve built to learn by doing.</h2>
          <Link to="/projects" className="btn card px-5 py-2 rounded-xl text-sm">All projects</Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">{[PROJECTS[1], PROJECTS[2]].map((p) => <ProjectCard key={p.title} p={p} />)}</div>
      </section>

      <section className="card p-8 md:p-12 mt-20 text-center rv">
        <p className="text-sky text-sm">Open to internships</p>
        <h2 className="text-2xl md:text-3xl font-bold my-3">Looking for a frontend intern who cares about the details?</h2>
        <p className="text-white/70 max-w-xl mx-auto">I’m ready to contribute to a real product, learn from a team and keep growing into an AI web developer.</p>
        <div className="flex flex-wrap gap-3 justify-center mt-6">
          <Link to="/contact" className="btn gbtn px-6 py-3 rounded-xl">Get in touch</Link>
          <a href={RESUME} target="_blank" rel="noopener" className="btn card px-6 py-3 rounded-xl">Download resume</a>
        </div>
      </section>
    </>
  )
}
