import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { columns, DepartmentButtons } from '../../utils/DepartmentHelper';
import axios from 'axios';

const DepartmentLists = (props) => {
    const [departments, setDepartments] = useState([]);
    const [depLoading, setDepLoading] = useState(false);
    const [filteredDepartments, setFilteredDepartments] = useState([]);

    const onDepartmentDelete = async (id) => {
         const data = departments.filter(dep => dep._id !== id);
            setDepartments(data);
    }

    useEffect(() => {
        const fetchDepartments = async () => {
            setDepLoading(true); // Set loading to true before fetching data
            try {
                const response = await axios.get('http://localhost:5000/api/department', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })
                if (response.data.success) {
                    let sno = 1;
                    const data = await response.data.departments.map((dep) => (
                        {
                            _id: dep._id,
                            sno: sno++,
                            dep_name: dep.dep_name,
                            action: (<DepartmentButtons Id={dep._id} onDepartmentDelete={onDepartmentDelete}/>)
                        }
                    ))
                    setDepartments(data);
                    setFilteredDepartments(data); // Initialize filteredDepartments with all departments
                }
            } catch (error) {
                if (error.response && !error.response.data.success) {
                    alert(error.response.data.error);
                }
            } finally {
                setDepLoading(false); // Set loading to false after fetching data
            }
        }
        fetchDepartments();
    }, []);

    const filterDepartments = (e) => {
        const records = departments.filter((dep) => 
            dep.dep_name.toLowerCase().includes(e.target.value.toLowerCase()))
        setFilteredDepartments(records);
    }

    return (
        <>{depLoading ? <div>Loading...</div> :
            <div className='p-5'>
                <div className='text-center'>
                    <h3 className='text-2xl font-bold'>Manage Depatments</h3>
                </div>
                <div className='flex justify-between items-center'>
                    <input
                        className='px-4 py-0.5 border w-55'
                        type="text"
                        onChange={filterDepartments}
                        placeholder='Search Department Name' />
                    <Link to="/admin-dashboard/add-department" className='px-4 py-1 bg-orange-500 rounded text-white'>Add Department</Link>
                </div>
                <div className='mt-5'>
                    <DataTable
                        columns={columns} data={filteredDepartments} pagination/>
                </div>
            </div>
        }</>
    )
}

export default DepartmentLists
