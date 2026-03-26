import React from 'react'
import { useAuth } from '../context/authContext'
import AdminSidebar from '../components/dasgboard/AdminSidebar';
import Navbar from '../components/dasgboard/Navbar';
import { Outlet } from 'react-router-dom';


const AdminDashboard = (props) => {
    const {user, loading} = useAuth();

    return (
        <div className='flex'>
            <AdminSidebar />
            <div className='flex-1 ml-64 bg-gray-100 h-screen'>
                <Navbar />
                <Outlet />
            </div>
        </div>
    )
}

export default AdminDashboard
