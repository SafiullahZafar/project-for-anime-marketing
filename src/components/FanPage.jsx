import React,{useState,useEffect,useRef} from 'react'
import SvgRotation from '../routers/SvgRotation'
import {useForm} from "react-hook-form"
import '../App.css'

const FanPage = ({onNext}) => {
        
    const {
        register,
        handleSubmit,
        getValues,
        setValue,
        formState:{errors},
    } = useForm({
         defaultValues: { battles:["","","",""]},
    })
    const inputRef = useRef([])
    const onSubmit=(data)=>{
        const code=data.battles.join("")
        if(code.length ===4 && onNext) onNext(data.battles);
    };
    // so handle the change
    const handleChange=(e,index)=>{
        const val=e.target.value
        if (!/^[0-9]?$/.test(val)) {
            return
        }
        const newvalue=getValues('battles')
        newvalue[index]=val
        setValue('battles',newvalue)
        if (val && index <3) {
            inputRef.current[index+1].focus()
        }
    }
    const handleDown=(e,index)=>{
        if (e.key === 'Backspace' && !getValues('battles')[index] && index>0) {
            inputRef.current[index-1].focus()
        }
    }
    return (
        <div className='backdrop-blur-xl allo h-screen w-screen flex items-center justify-center glow-text text-violet-400'>
            <div className='h-[80vh] w-[60vw] rounded-3xl bg-black '>
                <div className='flex justify-center'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="150" height="150">
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <path id="dragonBallZPath4" d="M150,150 m-95,0 a95,95 0 1,1 190,0 a95,95 0 1,1 -190,0" fill="none" />
            </defs>

            <g className="text-rotate">
              <text fontFamily="Orbitron" fontSize="12" fill="#cc00ff" letterSpacing="2">
                <textPath href="#dragonBallZPath4" startOffset="0%">
                  DRAGON BALL Z • DRAGON BALL Z • DRAGON BALL Z • DRAGON BALL Z •
                </textPath>
              </text>
            </g>

            <g className="central-symbol" stroke="#9900cc" strokeWidth="4" fill="none" transform="translate(150,150)">
              <circle cx="0" cy="0" r="42" />
              <polygon
                points="-18,-12 -9,-12 0,-24 9,-12 18,-12 9,0 18,12 9,12 0,24 -9,12 -18,12 -9,0"
                fill="#9900cc"
                stroke="#fff"
                strokeWidth="2"
              />
              <path d="M-55,0 C-25,-55,25,-55,55,0 C25,55,-25,55,-55,0Z" stroke="#cc99ff" strokeWidth="2" fill="none" />
            </g>

            <g>
              <circle className="particles" cx="150" cy="90" r="2" />
              <circle className="particles" cx="200" cy="150" r="3" />
              <circle className="particles" cx="100" cy="150" r="2.5" />
              <circle className="particles" cx="150" cy="210" r="2" />
              <circle className="particles" cx="180" cy="120" r="1.5" />
              <circle className="particles" cx="120" cy="180" r="2" />
            </g>
          </svg>


                </div>
                <div>
                    <h2 className='py-2 glow-text text-3xl flex justify-center wh2'>

                        Imortant Question !!!!
                    </h2>
                    <h3 className='flex glow-text justify-center top-3 relative  wh3'>
                        "All these years with Dragon Ball Z… how many battles have we watched?"            </h3>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col  items-center'>
                    {/* red line  */}
                    <div className='flex gap-4 font-mono text-4xl'>
                        {Array(4).fill(0).map((_,idx)=>(
                            <div key={idx} className='relative w-10 wline  text-center'>
                                <input type="text" 
                                maxLength={1}
                                {...register(`battles.${idx}`,
                                    {
                                        required:true,
                                        pattern: /^[0-9]$/,
                                    }
                                )}
                                ref={(el) =>(inputRef.current[idx]=el)}
                                onChange={(e)=> handleChange(e,idx)}
                                onKeyDown={(e)=>handleDown(e,idx)}
                                className='relative left-0 w-full h-full text-center text-3xl text-purple-500 top-7 bg-transparent border-none outline-none caret-transparent'
                                />
                                <div className='w-full h-[3px] bg-purple-500 mt-4'>

                                </div>
                            </div>
                        ))}
                    </div>
                   
                    {errors.battles && (
                        <span className='text-red-500 no-glow top-8 relative'>Please enter a valid number !</span>
                    )}
                    <button type="submit" 
                    className='bg-gray-900 text-purple-300 hover:bg-purple-950 hover:text-violet-100 glow-text px-6 py-2 mt-10 rounded-lg text-lg'
                    >Enter</button>
                </form>
            </div>
        </div>
    )
}

export default FanPage