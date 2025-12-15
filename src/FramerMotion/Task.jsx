import React from 'react'
import { motion } from "framer-motion";



const Task = () => {
  return (
    <motion.div
     initial= {{opacity: 0}}
        animate = {{opacity: 1}}
        whileHover = {{scale: 1.2}}
        className="px-4 py-2 bg-green-500 text-white cursor-pointer inline-block"
    >
       Hello 
    </motion.div>
  )
}

export default Task