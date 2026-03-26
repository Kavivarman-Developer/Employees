import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AddDepartment = (props) => {
    const navigate = useNavigate();

    const [departments, setDepartments] = useState({
        dep_name: '',
        description: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setDepartments({
            ...departments, [name] : value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/api/department/add', departments, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })

            if(response.data.success){
                navigate('/admin-dashboard/departments')
            }

        } catch (error) {
            if(error.response && !error.response.data.success){
                alert(error.response.data.error);
            }
        }
    }

    return (
        <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-97'>
            <h2 className='text-2xl font-bold mb-6'>Add Department</h2>
            <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                    <label
                        htmlFor="dep_name"
                        className='text-sm font-medium text-gray-700'
                    >
                        Department Name
                    </label>
                    <input
                        name='dep_name'
                        type="text"
                        placeholder='Department Name'
                        onChange={handleChange}
                        className='mt-1 w-full p-2 border border-gray-300 rounded-md'
                        required
                    />
                </div>

                <div className='mt-3'>
                    <label
                        htmlFor="description"
                        className='block text-sm font-medium text-gray-700'
                    >
                        Description
                    </label>
                    <textarea
                        name="description"
                        placeholder='Description'
                        onChange={handleChange}
                        className='mt-1 p-2 block w-full border border-gray-300 rounded-md'
                        rows="4"
                    ></textarea>
                </div>
                <button
                    type='submit'
                    className='w-full mt-6 bg-orange-500 hover:bg-orange-700 text-white font-semibold
                    py-2 px-4 rounded-2xl shadow-md transition duration-300 ease-in-out'
                >
                    Add Department
                </button>
            </form>
        </div>
    )
}

export default AddDepartment
