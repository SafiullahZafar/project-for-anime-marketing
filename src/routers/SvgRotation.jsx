import React,{useState,useEffect} from 'react'
import GreenBall from '../svgs/greenball'
import RedBall from '../svgs/redball'
import PurpleBall from '../svgs/purpleball'

const SvgRotation = () => {
  const balls=[<GreenBall />, <PurpleBall />, <RedBall />];
  const [Dragomz, setDragomz] = useState(0);
  useEffect(() => {
    const interval=setInterval(() => {
      setDragomz(perv=>(perv +1) % balls.length)
    },3000);
  
    return () => clearInterval(interval)
  },[])
  
  return (
    <div>
      {balls[Dragomz]}
    </div>
  )
}

export default SvgRotation