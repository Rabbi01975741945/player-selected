import React from 'react'
import { SiBitcoinsv } from "react-icons/si";
import logo from '../assets/logo.png'

const Nav = ({balance}) => {
  return (
<div className='flex  justify-between items-center'>
    <div>
        <img src={logo} alt="image not found" />
    </div>
    <ul className='flex items-center'>
        <li className='mx-2 text-lg font-["Poppins"] text-gray-600 hover:cursor-pointer'>Home</li>
        <li className='mx-2 text-lg font-["Poppins"] text-gray-600 hover:cursor-pointer'>Fixture</li>
        <li className='mx-2 text-lg font-["Poppins"] text-gray-600 hover:cursor-pointer'>Teams</li>
        <li className='mx-2 text-lg font-["Poppins"] text-gray-600 hover:cursor-pointer'>Schedules</li>
        <li className='mx-2 text-lg font-["Poppins"] text-gray-600 hover:cursor-pointer'><button className='btn'>{balance} <span className='text-orange-500'><SiBitcoinsv /></span></button></li>
    </ul>

</div>
  )
}

export default Nav