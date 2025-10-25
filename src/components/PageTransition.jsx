import React from 'react'
import { motion } from 'framer-motion'

// This component wraps each page to provide a consistent fade-in/out animation
const PageTransition = ({ children }) => {
  const animations = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  }

  return (
    <motion.div
      variants={animations}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  )
}

export default PageTransition
