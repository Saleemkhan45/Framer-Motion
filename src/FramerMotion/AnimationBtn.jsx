import React from 'react'
import { motion } from "framer-motion";



const AnimationBtn = () => {
  return (
    <div>
        <motion.button
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.9 }}
  transition={{ type: "spring", stiffness: 300 }}
  className="px-6 py-2 bg-blue-600 text-white rounded"
>
  Login
</motion.button>

    </div>
  )
}

export default AnimationBtn