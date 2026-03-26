import axios from 'axios';
import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditDepartment = (props) => {
    const { id } = useParams(); // Extracting the department ID from the URL parameters
    const [department, setDepartment] = useState([]);
    const [depLoading, setDepLoading] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchDepartments = async () => {
            setDepLoading(true); // Set loading to true before fetching data
            try {
                const response = await axios.get(`http://localhost:5000/api/department/${id}`, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                    }
                })
                if (response.data.success) {

                    setDepartment(response.data.department);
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

     const handleChange = (e) => {
        const { name, value } = e.target;
        setDepartment({
            ...department, [name] : value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(`http://localhost:5000/api/department/${id}`, department, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            })

            if(response.data.success){
                navigate('/admin-dashboard/departments');
            }

        } catch (error) {
            if(error.response && !error.response.data.success){
                alert(error.response.data.error);
            }
        }finally{
            setDepLoading(false); // Set loading to false after submitting
        }
    }

    return (
        <>{depLoading ? <div>Loading...</div> :
            <div className='max-w-3xl mx-auto mt-10 bg-white p-8 rounded-md shadow-md w-97'>
                <h2 className='text-2xl font-bold mb-6'>Edit Department</h2>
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
                            value={department.dep_name || ''}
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
                            value={department.description || ''}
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
                        Edit Department
                    </button>
                </form>
            </div>
        }</>
    )
}

export default EditDepartment
