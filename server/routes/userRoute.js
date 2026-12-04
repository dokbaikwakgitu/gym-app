// get a single user by id
import express from 'express';
import * as userController from '../controllers/userController.js';
import { protect, restrictTo } from '../controllers/authController.js';

const router = express.Router();

//--------------------PROTECTED ROUTE--------------------
router
  .route('/me')
  .get(protect, userController.getMe)
  .patch(protect, userController.editMe);

router.route('/:id').get(protect, restrictTo('admin'), userController.getUser);

export default router;
