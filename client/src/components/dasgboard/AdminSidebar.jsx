import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaBuilding, FaCalculator, FaCog, FaMoneyBillWave, FaTachometerAlt, FaUsers } from 'react-icons/fa';

const AdminSidebar = (props) => {
    return (
        <div className='bg-gray-800 text-white h-screen fixed left-0 top-0 bottom-0 sapce-y-2 w-64'>
            <div className='bg-orange-500 h-12 flex items-center justify-center'>
                <h3 className='text-2xl text-center'>Employee MLS</h3>
            </div>
            <div className='px-4 py-3 '>
                <NavLink to="/admin-dashboard"
                    className={({ isActive }) => `${isActive ? "bg-orange-500" : ""} flex items-center space-x-4 py-2.5 px-4 rounded hover:bg-orange-400`} end>
                    <FaTachometerAlt />
                    <span>Dashboard</span>
                </NavLink>
                <NavLink to="/admin-dashboard/employees"
                    className='flex items-center space-x-4 py-2.5 px-4 rounded hover:bg-orange-400'>
                    <FaUsers />
                    <span>Employee</span>
                </NavLink>
                <NavLink to="/admin-dashboard/departments"
                    className={({ isActive }) => `${isActive ? "bg-orange-500" : ""} flex items-center space-x-4 py-2.5 px-4 rounded hover:bg-orange-400`}>
                    <FaBuilding />
                    <span>Department</span>
                </NavLink>
                <NavLink to="/admin-dashboard"
                    className='flex items-center space-x-4 py-2.5 px-4 rounded hover:bg-orange-400'>
                    <FaCalculator />
                    <span>Leave</span>
                </NavLink>
                <NavLink to="/admin-dashboard"
                    className='flex items-center space-x-4 py-2.5 px-4 rounded hover:bg-orange-600'>
                    <FaMoneyBillWave />
                    <span>Salary</span>
                </NavLink>
                <NavLink to="/admin-dashboard"
                    className='flex items-center space-x-4 py-2.5 px-4 rounded hover:bg-orange-400'>
                    <FaCog />
                    <span>Settings</span>
                </NavLink>

            </div>
        </div>
    )
}

export default AdminSidebar
