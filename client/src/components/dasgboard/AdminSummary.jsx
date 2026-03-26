import React from 'react'
import SummaryCard from './SummaryCard'
import { FaBuilding, FaCheckCircle, FaFileAlt, FaHourglassHalf, FaMoneyBillAlt, FaTimesCircle, FaUsers } from 'react-icons/fa'

const AdminSummary = (props) => {
    return (
        <div className='p-6'>
            <h3 className='text-2xl font-bold'>Dashboard Overview</h3>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mt-6'>
                <SummaryCard icon={<FaUsers />} text="Total Employees" number={32} color="bg-teal-600"/>
                <SummaryCard icon={<FaBuilding />} text="Total Departments" number={7} color="bg-yellow-600"/>
                <SummaryCard icon={<FaMoneyBillAlt />} text="Month Salary" number="$732" color="bg-orange-600"/>
            </div>

            <div className='mt-12'>
                <h4 className='text-2xl font-bold'>Leave Details</h4>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 mt-6'>
                    <SummaryCard icon={<FaFileAlt />} text="Total Leave Requests" number={5} color="bg-blue-600"/>
                    <SummaryCard icon={<FaCheckCircle />} text="Approved Leave Requests" number={3} color="bg-green-600"/>
                    <SummaryCard icon={<FaHourglassHalf />} text="Pending Leave Requests" number={2} color="bg-yellow-600"/>
                    <SummaryCard icon={<FaTimesCircle />} text="Rejected Leave Requests" number={0} color="bg-red-600"/>
                </div>
            </div>
        </div>
    )
}

export default AdminSummary
