import express from 'express';
import {
    applyJob,
    getMyApplications,
    getJobApplicants,
    updateApplicationStatus,
} from '../controllers/applicationController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';
import upload from '../middlewares/uploadMiddleware.js';

const router = express.Router();

router.post('/apply', protect, authorize('candidate'), upload.single('resume'), applyJob);
router.get('/my-applications', protect, authorize('candidate'), getMyApplications);
router.get('/job/:jobId', protect, authorize('employer'), getJobApplicants);
router.put('/:id/status', protect, authorize('employer'), updateApplicationStatus);

export default router;
