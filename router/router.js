import express from 'express';
import { createUser, deleteUser, getUser, updateUser } from '../controller/user.controller.js';
const router=express.Router();

router.route('/create').post(createUser);
router.route('/get/:id').get(getUser);
router.route('/update/:id').patch(updateUser);
router.route('/delete').delete(deleteUser);


export default router