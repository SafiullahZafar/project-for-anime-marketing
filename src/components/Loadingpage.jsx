import React from 'react'
import '../App.css'

import { useState,useEffect } from 'react'
import SvgRotation from '../routers/SvgRotation'
import '../App.css'
const Loadingpage = ({onLoading}) => {
    const colors=['green' ,'purple' ,'red' ]
    const [color, setColor] = useState(0)
    const [progress, setprogress] = useState(1)
    useEffect(() => {
      const interval=setInterval(() => {
        setColor(perv=>(perv +1) % colors.length)
      }, 3000);
    
      return () =>clearInterval(interval)
    }, [])
    useEffect(() => {
        let timeout;
      const progressinterval=() => {
        setprogress(perv=>{if (perv >= 100) {
  setTimeout(() => onLoading?.(), 0);
  return 100;
}
        // Calculate how much to increase
        const nextstep=
        perv < 40 
        ? perv + Math.random() *5+3  //little bit fast
        :perv < 85
        ? perv + Math.random() *3+2  //moderate speed
        : perv + Math.random() *1 +0.1 // slow at end 
        return nextstep>100?100:nextstep;
         }) //increase the progress bar 
         const delay= Math.random()*400 +100
         timeout=setTimeout(progressinterval,delay);
      };
        progressinterval()
      return () =>clearTimeout(timeout)
    }, [onLoading])
    

  return (
    <div className=' h-[100vh] bg-black ' 
    style={{color:colors[color]}}
    >
        <div className='text-3xl font-medium flex justify-center relative top-24 ' id=''>{Math.floor(progress)}%</div>
    <div className=' flex items-center justify-center top-28 relative '>
        <SvgRotation/>  {/*show svg on screen*/}
    </div>
    </div>
  )
}

export default Loadingpage
