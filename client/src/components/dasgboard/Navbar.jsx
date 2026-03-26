import React from 'react'
import { useAuth } from '../../context/authContext'

const Navbar = (props) => {
    const {user} = useAuth();
    return (
        <div className='flex items-center justify-between h-12 bg-orange-500 text-white px-5'>
            <p>Welcome {user.name}</p>
            <button className='px-4 py-1 bg-orange-700 hover:bg-orange-800'>Logout</button>
        </div>
    )
}

export default Navbar
