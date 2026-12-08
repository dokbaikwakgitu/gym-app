import express from 'express';
import * as statController from '../controllers/statController.js';
import { protect, restrictTo } from '../controllers/authController.js';

const router = express.Router();

//--------------------PROTECTED ROUTE--------------------
router
  .route('/')
  .get(protect, restrictTo('admin'), statController.getAdminStats);

export default router;
