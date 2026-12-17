import { useEffect, useState } from 'react'

// Adds the "in" class to every .rv element as it scrolls into view. Re-runs on route change.
export function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }),
      { threshold: 0.1 }
    )
    document.querySelectorAll('.rv').forEach((el, i) => {
      el.style.transitionDelay = Math.min(i * 60, 300) + 'ms'
      io.observe(el)
    })
    return () => io.disconnect()
  }, [dep])
}

export function useTyping(roles) {
  const [text, setText] = useState('')
  useEffect(() => {
    let r = 0, c = 0, del = false, id
    const step = () => {
      const w = roles[r]
      c += del ? -1 : 1
      setText(w.slice(0, c))
      let ms = del ? 40 : 80
      if (!del && c === w.length) { del = true; ms = 1400 }
      else if (del && c === 0) { del = false; r = (r + 1) % roles.length; ms = 300 }
      id = setTimeout(step, ms)
    }
    step()
    return () => clearTimeout(id)
  }, [roles])
  return text
}
