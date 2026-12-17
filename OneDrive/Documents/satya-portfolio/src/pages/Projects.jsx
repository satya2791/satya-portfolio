import PageTitle from '../components/PageTitle'
import ProjectCard from '../components/ProjectCard'
import { PROJECTS } from '../data'

export default function Projects() {
  return (
    <>
      <PageTitle title="Small builds, real lessons in how interfaces work." sub="Each project started as a way to understand one idea properly — components, browser storage, async data, timers or form logic. Every Live Demo button opens that project’s own deployed site in a new tab." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{PROJECTS.map((p) => <ProjectCard key={p.title} p={p} />)}</div>
    </>
  )
}
