import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export const columns = [
    {
        name: "S No",
        selector: (row) => row.sno,
        width: "80px",
    },
    {
        name: "Name",
        selector: (row) => row.name,
        sortable: true,
        width: "100px",
    },
    {
        name: "Image",
        selector: (row) => row.profileImage,
        width: "100px",
    },
    {
        name: "Department",
        selector: (row) => row.dep_name,
        width: "150px",
    },
    {
        name: "DOB",
        selector: (row) => row.dob,
        sortable: true,
        width: "150px",
    },
    {
        name: "Action",
        selector: (row) => row.action,
        center: true,
    },
];


export const fetchDepartments = async () => {
    let departments;
    try {
        const response = await axios.get('http://localhost:5000/api/department', {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
        if (response.data.success) {
            departments = response.data.departments;
        }
    } catch (error) {
        if (error.response && !error.response.data.success) {
            alert(error.response.data.error);
        }
    }
    return departments;
};



export const EmployeetButtons = ({ Id }) => {
    const navigate = useNavigate();

    return (
        <div className="flex space-x-3">
            <button
                className="px-3 py-1 bg-blue-400 rounded text-white"
                onClick={() => navigate(`/admin-dashboard/department/${Id}`)}
            >View</button>
            <button className="px-3 py-1 bg-green-500 rounded text-white"
                onClick={() => handleDelete(Id)}
            >Edit</button>
            <button className="px-3 py-1 bg-yellow-500 rounded text-white"
                onClick={() => handleDelete(Id)}
            >Salary</button>
            <button className="px-3 py-1 bg-orange-500 rounded text-white"
                onClick={() => handleDelete(Id)}
            >Leave</button>
        </div>
    )
} 