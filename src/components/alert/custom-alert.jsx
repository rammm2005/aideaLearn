'use client'

import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Alert({
  open,
  message,
  type = 'info',
  onClose
}) {
  const successAudio = useRef(null)
  const errorAudio = useRef(null)

  useEffect(() => {
    if (!open) return

    if (type === 'success') {
      successAudio.current?.play()
    }

    if (type === 'warning' || type === 'error') {
      errorAudio.current?.play()
    }
  }, [open, type])

  const styles = {
    success: 'border-green-400 bg-green-400/10 text-green-300',
    warning: 'border-orange-400 bg-orange-400/10 text-orange-300',
    error: 'border-red-400 bg-red-400/10 text-red-300',
    info: 'border-cyan-400 bg-cyan-400/10 text-cyan-300'
  }

  return (
    <>
      {/* AUDIO */}
      <audio ref={successAudio} src="/sounds/success.mp3" preload="auto" />
      <audio ref={errorAudio} src="/sounds/wrong.mp3" preload="auto" />

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-6 left-1/2 z-50 w-[90%] max-w-md -translate-x-1/2"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <div
              className={`relative rounded-xl border p-4 shadow-xl backdrop-blur ${styles[type]}`}
            >
              <button
                onClick={onClose}
                className="absolute right-3 top-3 text-sm opacity-70 hover:opacity-100"
              >
                ✕
              </button>

              <p className="text-sm leading-relaxed">{message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
