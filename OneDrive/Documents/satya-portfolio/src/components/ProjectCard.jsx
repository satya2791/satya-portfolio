import Icon from './Icon'
import Chip from './Chip'

const isUrl = (u) => /^https:\/\/[^\s"'<>]+$/.test(u || '')

export default function ProjectCard({ p }) {
  return (
    <article className="card p-6 rv flex flex-col">
      <div className="flex justify-between text-xs mb-3">
        <span className="text-sky">{p.kind}</span>
        <span className="text-white/50">{p.year}</span>
      </div>
      <h2 className="font-semibold mb-2">{p.title}</h2>
      <p className="text-white/70 text-sm flex-1">{p.desc}</p>
      <div className="flex flex-wrap gap-2 my-4">{p.tags.map((t) => <Chip key={t} tone="sky">{t}</Chip>)}</div>
      <div className="flex items-start gap-3">
        <a href={isUrl(p.repo) ? p.repo : '#'} target="_blank" rel="noopener" className="btn gbtn px-4 py-2 rounded-lg text-sm inline-flex gap-2 items-center">
          <Icon name="gh" size={16} /> GitHub
        </a>
        {isUrl(p.demo) ? (
          <a href={p.demo} target="_blank" rel="noopener" className="btn card px-4 py-2 rounded-lg text-sm">Live Demo</a>
        ) : (
          <span className="flex flex-col items-start">
            <span aria-disabled="true" className="px-4 py-2 rounded-lg text-sm border border-white/10 text-white/30 cursor-not-allowed select-none">Live Demo</span>
            <span className="text-[11px] text-white/40 mt-1">Not deployed yet</span>
          </span>
        )}
      </div>
    </article>
  )
}
