import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

interface Props {
  children: ReactNode
  className?: string
  /** ms to wait after coming into view, so neighbours arrive one after another */
  delay?: number
}

/** Fades its children up the first time they scroll into view (a plain fade under reduced motion, via CSS). */
const Reveal = ({ children, className = '', delay }: Props) => {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </div>
  )
}

export default Reveal
