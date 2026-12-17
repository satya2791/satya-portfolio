export default function Chip({ children, tone = 'pu' }) {
  const c = tone === 'pu' ? 'border-pu/50 text-pu' : 'border-sky/50 text-sky'
  return <span className={`px-3 py-1 rounded-full text-sm border ${c}`}>{children}</span>
}
