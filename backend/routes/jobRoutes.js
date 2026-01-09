import express from 'express';
import {
    getJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    getMyJobs,
} from '../controllers/jobController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
    .get(getJobs)
    .post(protect, authorize('employer'), createJob);

router.route('/my-jobs').get(protect, authorize('employer'), getMyJobs);

router.route('/:id')
    .get(getJobById)
    .put(protect, authorize('employer'), updateJob)
    .delete(protect, authorize('employer'), deleteJob);

export default router;
