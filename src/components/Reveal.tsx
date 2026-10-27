import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'

/** Fades its children up the first time they scroll into view (no motion under reduced-motion, via CSS). */
const Reveal = ({ children, className = '' }: { children: ReactNode; className?: string }) => {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`reveal ${inView ? 'in' : ''} ${className}`}>
      {children}
    </div>
  )
}

export default Reveal
