import React from 'react'
import { Link } from 'react-router-dom'
import NavBar from '../routers/NavBar'

const Channel = () => {
  return (
    <div>
      <nav>
        <NavBar/>
      </nav>
      <h1>Hi i am Channal</h1>
      <Link to='/'>Go back to home</Link>
    </div>
  )
}

export default Channel
