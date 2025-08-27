import React from 'react'
import Nav from './Nav'
import { Outlet } from 'react-router-dom'


const Root = () => {
  return (
    <div className='max-w-11/12 mx-auto'>
        <Nav></Nav>
        <Outlet></Outlet>
    </div>
  )
}

export default Root