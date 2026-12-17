import PageTitle from '../components/PageTitle'
import Chip from '../components/Chip'
import Icon from '../components/Icon'
import { SKILLS, GH, LI, EM } from '../data'

const Chips = ({ items, tone }) => <div className="flex flex-wrap gap-2">{items.map((x) => <Chip key={x} tone={tone}>{x}</Chip>)}</div>

export function About() {
  return (
    <>
      <PageTitle title="About Me" sub="Who I am and where I’m headed" />
      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6 rv text-white/80 leading-relaxed space-y-3">
          <p>I'm a Computer Science and Engineering student specializing in CSM (Computer Science and Machine Learning) at BVRIT College of Engineering, Narsapur. I'm passionate about creating interactive, user-friendly websites and applications.</p>
          <p>I've learned HTML, CSS, JavaScript and React, and I'm now expanding into backend development with Node.js and Express.js, with an interest in bringing AI into web apps.</p>
        </div>
        <div className="space-y-6">
          <div className="card p-6 rv"><h2 className="font-semibold text-pu mb-2">Career goal</h2><p className="text-white/80">To become an AI Web Developer building modern, scalable and intelligent web applications.</p></div>
          <div className="card p-6 rv"><h2 className="font-semibold text-sky mb-3">Strengths</h2><Chips items={['Problem-solving', 'Willingness to learn', 'Team collaboration', 'Time management']} /></div>
          <div className="card p-6 rv"><h2 className="font-semibold text-pu mb-3">Technical interests</h2><Chips tone="sky" items={['Frontend development', 'Backend with Node.js', 'AI in web apps']} /></div>
        </div>
      </div>
    </>
  )
}

export function Skills() {
  return (
    <>
      <PageTitle title="Skills" sub="What I know, and what I’m learning now" />
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card p-6 rv md:col-span-2"><h2 className="font-semibold text-pu mb-4">Frontend · Completed</h2><Chips items={SKILLS.frontend} /></div>
        <div className="card p-6 rv"><h2 className="font-semibold text-pu mb-4">Tools · Completed</h2><Chips items={SKILLS.tools} /></div>
        <div className="card p-6 rv md:col-span-3" style={{ borderStyle: 'dashed' }}><h2 className="font-semibold text-sky mb-4">Currently learning</h2><Chips tone="sky" items={SKILLS.learning} /></div>
      </div>
    </>
  )
}

export function Education() {
  return (
    <>
      <PageTitle title="Education" sub="My academic journey" />
      <div className="card p-8 rv max-w-2xl">
        <h2 className="text-xl font-semibold text-pu">B.Tech – Computer Science and Engineering (CSM)</h2>
        <p className="mt-2 text-white/80">B V Raju Institute of Technology (BVRIT), Narsapur</p>
        <div className="flex flex-wrap gap-2 mt-4"><Chip tone="sky">Currently in 3rd year</Chip><Chip>Expected graduation: 2028</Chip></div>
      </div>
    </>
  )
}

export function Contact() {
  const rows = [['em', 'mailto:' + EM, EM, false], ['gh', GH, 'github.com/satya2791', true], ['li', LI, 'LinkedIn profile', true]]
  return (
    <>
      <PageTitle title="Contact" sub="Let’s build something together" />
      <div className="max-w-xl space-y-5 rv">
        <p className="text-white/70">Reach out by email or find me on GitHub and LinkedIn.</p>
        {rows.map(([i, href, label, ext]) => (
          <a key={label} className="btn card p-4 flex gap-3 items-center" href={href} {...(ext && { target: '_blank', rel: 'noopener' })}><Icon name={i} /> {label}</a>
        ))}
      </div>
    </>
  )
}
