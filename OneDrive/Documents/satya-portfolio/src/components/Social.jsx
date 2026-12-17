import Icon from './Icon'
import { GH, LI, EM } from '../data'

export default function Social() {
  const items = [['gh', GH, 'GitHub', true], ['li', LI, 'LinkedIn', true], ['em', 'mailto:' + EM, 'Email', false]]
  return (
    <div className="flex gap-3">
      {items.map(([i, href, label, ext]) => (
        <a key={label} className="btn card p-3" href={href} aria-label={label} {...(ext && { target: '_blank', rel: 'noopener' })}>
          <Icon name={i} />
        </a>
      ))}
    </div>
  )
}
