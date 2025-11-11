import React,{useEffect,useState,useRef} from 'react'
import '../App.css'
import NavBar from '../routers/NavBar'
import image1 from '../assets/images/image(C1).jpg';
import image2 from '../assets/images/image(C2).jpg';
import image3 from '../assets/images/image(C3).jpg';
import image4 from '../assets/images/image(C4).jpg';
import image5 from '../assets/images/image(C5).jpg';
import image6 from '../assets/images/image(C6).jpg';
import image7 from '../assets/images/image(C7).jpg';

const HomePage = () => {
const images = [
  "https://images7.alphacoders.com/902/thumb-1920-902283.jpg",
  "https://wallpapers.com/images/high/goku-dragon-ball-super-4git0nhrx1ro8v9c.webp",
  "https://wallpapers.com/images/high/goku-dragon-ball-super-fdm7hqrn5xkg08ge.webp",
  "https://images4.alphacoders.com/197/thumb-1920-197836.jpg",
  "https://wallpapers.com/images/high/goku-ultra-4k-hd-beerus-and-vegeta-x4z2942ptkieueiy.webp",
  "https://wallpapers.com/images/high/goku-dragon-ball-super-qriquqn36rficw5d.webp",
];
     const [index, setIndex] = useState(0)
        useEffect(() => {
          const interval=setInterval(() => {
            setIndex((prev)=>(prev+1)%images.length)
          }, 4000);
          return () =>clearInterval(interval) 
        }, [])
         const trendingImages=[image1, image2, image3, image4, image5, image6,image7]
         const [zoomImage, setZoomImage] = useState(null);
  const scrollRef = useRef(null);

        const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

useEffect(() => {
  const moveCursor = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  window.addEventListener('mousemove', moveCursor);
  return () => window.removeEventListener('mousemove', moveCursor);
}, []);


  return (
    
    <div className=' bg-black md:h-[200vh] text-[#7bffe9] h-[100%] overflow-hidden'>

        <nav>
            <NavBar/>
        </nav>
            <div
  className="fixed pointer-events-none w-5 h-5 bg-[#32fad955] rounded-full z-[9] transition-transform duration-100 ease-out transform -translate-x-1/2 -translate-y-1/2"
  style={{
    left: `${cursorPos.x}px`,
    top: `${cursorPos.y}px`,
  }}
></div>
        <div className='relative md:h-[90vh] h-[50vh]  w-full'>
        <div className='absolute inset-0 bg-cover bg-center hidden md:block bg-image'
        style={{
            backgroundImage : `url(${images[index]})`
        }}
        ></div>
            <div className='absolute inset-0 bg-black/85'></div>
                <div className='relative  z-10   '>
                    <div className='flex justify-between relative top-[-17px] topB '>
                        <h5 className='text-xl relative top-16 px-2 font-semibold textS'>since</h5>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="200" height="200">
      <defs>
        <path
          id="orbitPath"
          d="M150,150 m-90,0 a90,90 0 1,1 180,0 a90,90 0 1,1 -180,0"
          fill="none"
        />
      </defs>

      {/* Orbiting Text */}
      <g className="svg-text-orbit">
        <text fontFamily="Orbitron" fontSize="13" fill="#ff5522" letterSpacing="2">
          <textPath href="#orbitPath" startOffset="0%">
            DRAGON BALL Z • DRAGON BALL Z • DRAGON BALL Z •
          </textPath>
        </text>
      </g>

      {/* Central Symbol */}
      <g className="svg-central-symbol" transform="translate(150,150)">
        <path d="M-45,-40 H-10 Q20,0 -10,40 H-45 Z" fill="none" stroke="#ff4411" strokeWidth="5" />
        <path
          d="M10,-40 H45 Q65,-20 45,0 Q65,20 45,40 H10 Q30,20 10,0 Q30,-20 10,-40 Z"
          fill="none"
          stroke="#ffbb33"
          strokeWidth="5"
        />
        <circle cx="0" cy="0" r="55" stroke="#ff7744" strokeWidth="2" fill="none" opacity="0.6" />
        <circle cx="0" cy="0" r="3" fill="#ffcc66" />
      </g>

      {/* Sparks */}
      <g>
        {[
          { dx: '40px', dy: '-30px', scale: 1.2, delay: '0s', r: 2 },
          { dx: '-35px', dy: '25px', scale: 0.8, delay: '0.2s', r: 1.5 },
          { dx: '30px', dy: '45px', scale: 1.1, delay: '0.4s', r: 1.5 },
          { dx: '-40px', dy: '-35px', scale: 1.0, delay: '0.6s', r: 2 },
          { dx: '0px', dy: '50px', scale: 1.3, delay: '0.8s', r: 2 },
          { dx: '0px', dy: '-50px', scale: 0.9, delay: '1s', r: 2 },
          { dx: '25px', dy: '-40px', scale: 1.1, delay: '1.2s', r: 2 },
          { dx: '-25px', dy: '40px', scale: 0.9, delay: '1.4s', r: 1.5 },
        ].map((spark, i) => (
          <circle
            key={i}
            className="svg-spark"
            style={{
              '--dx': spark.dx,
              '--dy': spark.dy,
              '--scale': spark.scale,
              animationDelay: spark.delay,
            }}
            cx="150"
            cy="150"
            r={spark.r}
          />
        ))}
      </g>
    </svg>
  <h5 className='text-xl relative top-16 px-2 font-semibold texts'>1989</h5>
                    </div>
                    <div className='flex justify-center glow-text '>
                    <h2 className='text-7xl font-semibold relative top-[-56px] topB textB'>Dragon Ball</h2>
                    <h1 className='text-9xl font-semibold relative top-[-56px] topB textZ'>Z</h1>
                    </div>
                    <div className='flex justify-between gap-2 lg:gap-[265px] relative top-[-35px] topC'>
                        <h3 className='text-lg font-medium texts'>Goku trains hard to protect Earth from destruction.</h3>
                        <h3 className='text-lg font-medium texts'>Dragon Ball Z inspires courage, friendship, and perseverance through incredible battles and adventures.</h3>
                        <h3 className='text-lg font-medium texts'>Powerful warriors clash fiercely, defending peace across the universe.</h3>
                    </div>
                
            </div>
            
        </div>
        <div className='relative top-[-75px] topC glow-text '>
             <svg viewBox="0 0 1000 150" preserveAspectRatio="none">
                {/* <!-- bluish glow -->  */}
                <defs>
                    <linearGradient id="blueGlow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1a2f6b" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                </defs>

                {/* <!-- fill area under curve -->  */}
                <path d="M0,80 Q500,0 1000,80 L1000,150 L0,150 Z" fill="url(#blueGlow)" />

                {/* <!-- pink rim stroke -->  */}
                <path d="M0,80 Q500,0 1000,80" fill="none" stroke="#ff2d8a" strokeWidth="3" />
                  
            </svg>
        </div>
        <div className=' relative top-[-87px] topC flex md:justify-center'>
            <h2 className='text-3xl font-black flex px-6 mb-4 textg textS '>Trending Now</h2>
        </div>
        <div className='block md:hidden top-[-90px] topC  relative'>
            <div className='flex justify-center '>
            <h2 className='w-[70%] texts textSS'>If you want to explore our website, dive into the other pages where you’ll discover a variety of exciting content and features. Each section is designed to capture your interest with visually appealing layouts, interactive elements, and unique experiences that are sure to grab your attention. From trending highlights to hidden gems, there’s plenty to explore.</h2>
            </div>
        </div>
        <div className='hidden md:block'>
        <div className=' relative flex top-[-87px] justify-center'>
        <div className='relative w-[56%] '>
            
            {/* scroll button  */}
            <button onClick={() => scrollTrending('left')}
                className='absolute left-2 text-5xl textg top-1/2 -translate-y-1/2 bg-black/5 text-[#c044fe] p-3 rounded-full z-10 hover:bg-black/70 '
                >
                 &#10094;
            </button>
            <button onClick={() => scrollTrending('right')}
                className='absolute text-5xl textg right-2 top-1/2 -translate-y-1/2 bg-black/5 text-[#c044fe] p-3 rounded-full z-10 hover:bg-black/70 '
                >
                &#10095;
            </button>
            
            {/* conatiner for images  */}
            <div 
            ref={scrollRef}
            id='trending-scroll'
            className=' flex gap-3 overflow-x-auto bg-[#aa04fc68]/10 scrollbar-hide scroll-smooth '>
                 {trendingImages.map((src ,index) =>(
                    <div 
                    key={index}
                    className='  relative flex-shrink-0 w-[18vw] h-[280px] rounded-lg  group cursor-pointer  transition-transform duration-300 ease-in-out'
                    onClick={()=> setZoomImage(src)}
                    >
                     <img src={src} alt={`Trending ${index +1}`} 
                     className=' w-full h-full object-cover transform transition-transform duration-300 group-hover:scale-110 '
                     />
                     <span className=' absolute bottom-2 left-2 bg-black/5 text-white  rounded text-9xl font-bold  drop-shadow-[9px_9px_8px_black] '>{index +1}</span>
                    </div>
                 ))}
            </div>
            
            {/* Zoom effect  */}
            {zoomImage && (
                <div className='fixed inset-0 bg-black/90 flex  items-center justify-center z-50'
                onClick={()=> setZoomImage(null)}
                >
                    <img src={zoomImage} alt="Zoomed" className='max-w-[90%] max-h-[80vh] rounded-lg shadow-lg transform scale-100 hover:scale-105 transition-transform'/>

                </div>
            )}
            </div>
        </div>
        </div>
        <div className='relative flex justify-center bottom-4 '>
            <h5 className='text-sm textss text-gray-600'>Code Protected: SafiDev Studios ©2025 | Reuse without permission is forbidden.</h5>
        </div>
        <div className='relative flex justify-center bottom-4'>
            <h5 className='text-xsm textss text-gray-600'>// Crafted with  passion & React  by SafiDev • 2025</h5>
        </div>
        </div>
  )
}

export default HomePage