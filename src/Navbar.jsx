import React from 'react'

const Navbar = ({setfilm}) => {
  return (
    <div className='nav'>
        <h1 className='hhhh'>Hesoré</h1>
        <input onChange={(e)=>setfilm(e.target.value)} type="text" placeholder='film' />
    </div>
  )
}

export default Navbar