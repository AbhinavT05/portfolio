import { motion } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

export default function SectionWrapper({ children, id, className = '' }) {
  const { ref, inView } = useInView()

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`section-padding max-w-6xl mx-auto px-6 ${className}`}
    >
      {children}
    </motion.section>
  )
}
