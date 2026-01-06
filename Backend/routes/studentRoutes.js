import express from 'express';
const router=express.Router();
import { findAll ,create,findById,updateStudent,deleteStudent,deleteAll} from '../controllers/studentController.js';



router.get('/getALl',findAll);
router.post('/create',create);
router.get('/get/:id',findById);
router.put('/update/:id',updateStudent);
router.delete('/delete/:id',deleteStudent);
router.delete('/deleteAll',deleteAll);

export  {router};