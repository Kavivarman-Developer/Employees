import express from 'express';
import { addEmployee, upload, getEmployees } from '../authController/employeeController.js';
import authMiddleware from '../middleware/authMiddleware.js';


const router = express.Router();

router.get('/', authMiddleware, getEmployees);
router.post('/add', authMiddleware, upload.single('profileImage'), addEmployee);
// router.get('/:id', authMiddleware, editDepartment);
// router.put('/:id', authMiddleware, updateDepartment);
// router.delete('/:id', authMiddleware, deleteDepartment);

export default router;
// This code sets up an Express router for handling department-related routes.