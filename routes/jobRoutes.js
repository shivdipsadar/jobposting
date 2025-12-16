import express from 'express';
import { getAllJobs, renderAdminPage, createJob, getJobDetails } from '../controllers/jobController.js';
import adminAuth from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllJobs);
router.get('/admin', renderAdminPage);
router.post('/admin/post', adminAuth, createJob);
router.get('/job/:id', getJobDetails);

export default router;
