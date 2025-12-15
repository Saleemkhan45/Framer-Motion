import { scale } from 'framer-motion'
import React from 'react'
import { motion } from "framer-motion";

const BtnAnimation = () => {
  return (
    <div>
        <motion.button
        whileHover={{scale: 1.1}}
        whileTap={{scale: 0.9}}
        >
            Click
        </motion.button>

    </div>
  )
}

export default BtnAnimation