import React from 'react'
import HelloAnimation from './FramerMotion/HelloAnimation'
import BtnAnimation from './FramerMotion/BtnAnimation'
import Task from './FramerMotion/Task'
import AnimationBtn from './FramerMotion/AnimationBtn'


const App = () => {
  return (
    <div>
      <HelloAnimation />
      <BtnAnimation />
      <Task />
      <AnimationBtn />
    </div>
  )
}

export default App