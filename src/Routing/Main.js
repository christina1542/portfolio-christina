import React from 'react'
import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

const Main = () => {
  return (
    <div style={{backgroundColor:"lightgray", height:"200px", width:"300px" }}>
      <Link to="/" className='navbar'>Main</Link>
      <Link to="/home" className='navbar'>Home</Link>
      <Link to="/about" className='navbar'>About</Link>
      <Link to="/products" className='navbar'>Products</Link>
      <Link to="/AllProduct" className='navbar'>AllProduct</Link>
      <Link to="/Cart" className='navbar'>Cart</Link>


      <Outlet/>
    </div>
  )
}

export default Main
