import React from 'react'
import {Link} from 'react-router-dom'

export default function Header() {
  return (
    <div className='d-flex justify-content-between bg-dark text-white'>
         <div>
          <h1>Store Managment App</h1>
         </div>
        <div className='me-5'>
            <Link className='btn btn-danger m-2' to={'/home'}>Home</Link>
            <Link className='btn btn-danger m-2' to={'/add'}>AddProduct</Link>
            <Link className='btn btn-danger m-2' to={'/about'}>About</Link>
            <Link className='btn btn-danger m-2' to={'/view'}>ViewProduct</Link>
            <Link className='btn btn-danger m-2' to={'/login'}>Login</Link>
         </div>
    </div>
  )
}
 