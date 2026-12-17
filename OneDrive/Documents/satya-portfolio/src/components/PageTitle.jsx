export default function PageTitle({ title, sub }) {
  return (
    <>
      <h1 className="text-3xl md:text-4xl font-bold mb-2 rv"><span className="grad">{title}</span></h1>
      <p className="text-white/60 mb-10 rv">{sub}</p>
    </>
  )
}
