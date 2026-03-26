import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { columns, EmployeetButtons } from '../../utils/EmployeeHelper';
import DataTable from 'react-data-table-component';

const List = (props) => {
    const [employees, setEmployees] = useState([]);
    const [empLoading, setEmpLoading] = useState(false);


      useEffect(() => {
        const fetctEmployees = async () => {
            setEmpLoading(true); // Set loading to true before fetching data
            try {
                const response = await axios.get('http://localhost:5000/api/employee', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })
                if (response.data.success) {
                    let sno = 1;
                    const data = await response.data.employees.map((emp) => (
                        {
                            _id: emp._id,
                            sno: sno++,
                            dep_name: emp.department.dep_name,
                            name: emp.userId.name,
                            dob: new Date(emp.dob).toLocaleDateString(),
                            profileImage: <img width={40} className='rounded-full' src={`http://localhost:5000/${emp.userId.profileImage}` } />,
                            action: (<EmployeetButtons Id={emp._id} /> ),
                        }
                    ))
                    setEmployees(data);
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            } finally {
                setEmpLoading(false); // Set loading to false after fetching data
            }
        }
        fetctEmployees();
    }, []);

    return (
        <div className='p-6'>
            <div className='text-center'>
                <h3 className='text-2xl font-bold'>Manage Employees</h3>
            </div>
            <div className='flex justify-between items-center'>
                <input
                    className='px-4 py-0.5 border w-55'
                    type="text"
                    placeholder='Search Employee Name' />
                <Link to="/admin-dashboard/add-employee" className='px-4 py-1 bg-orange-500 rounded text-white'>Add Employees</Link>
            </div>
            <div>
                <DataTable columns={columns} data={employees}/>
            </div>
        </div>
    )
}

export default List
