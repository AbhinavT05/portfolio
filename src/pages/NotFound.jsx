import { motion } from 'framer-motion'
import { FiArrowLeft } from 'react-icons/fi'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-8xl font-bold gradient-text mb-4">404</p>
        <h1 className="text-2xl font-semibold text-white mb-3">Page not found</h1>
        <p className="text-slate-400 text-sm mb-8 max-w-xs">
          Looks like you wandered off the path. Let's get you back.
        </p>
        <button
          onClick={() => window.location.href = '/'}
          className="btn-primary flex items-center gap-2 mx-auto"
        >
          <FiArrowLeft size={14} /> Back to home
        </button>
      </motion.div>
    </div>
  )
}
