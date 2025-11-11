import { useState } from 'react'
import './index.css'
import Loadingpage from './components/Loadingpage'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import FanPage from './components/FanPage';
import HomePage from './components/HomePage';
import Channel from './NavBar/Channel';
import Videos_Shorts from './NavBar/Videos_Shorts';
import LoginoutTiHome from './NavBar/LoginoutTiHome';


function App() {
const [isLoading, setIsLoading] = useState(false)  
const [showFanPage,setShowFanPage]=useState(false)
const [transition ,setTransition]=useState(false)
const handleLoadingComplete =()=>{
  // when loadinfg ends 
  setIsLoading(true)
  setShowFanPage(true)
}
const handleNext=()=>{
  // change pages from fan to home
  setTransition(true)
  // wait for animation that remove page 
  setTimeout(() => setShowFanPage(false), 700)
}

  return (
    <>
    <div className=" ">
    {/* Loading page  */}
      { !isLoading && <Loadingpage onLoading ={handleLoadingComplete} />}
       {/* for mounted it behind fan page  */}
       {isLoading && (
        <div className='absolute inset-0 z-0' > 
        <Router>
          <Routes>
            {/* default route  */}
           <Route path='/' element={<HomePage/>}/>
           <Route path='/channel' element={<Channel/>}/>
           <Route path='/shorts' element={<Videos_Shorts/>}/>
           <Route path='/login' element={<LoginoutTiHome/>}/>
          </Routes>
        </Router>
         
        </div>
       )}
      {/* FanPage process  */}
      {showFanPage && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${
          transition ?'opacity-0':'opacity-100'
        }`}>
        <FanPage onNext={handleNext}/>
      </div>
    )}
      </div>
    </>
  )
}

export default App
