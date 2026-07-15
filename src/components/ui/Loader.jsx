import { motion } from 'framer-motion'

export default function Loader({ onDone }) {
  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#080b14]"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-brand-600/30">
          A
        </div>
        <div className="w-48 h-0.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-600 to-indigo-400 rounded-full loader-bar"
            onAnimationEnd={onDone}
          />
        </div>
        <p className="text-slate-500 text-xs font-mono tracking-widest">LOADING</p>
      </motion.div>
    </motion.div>
  )
}
