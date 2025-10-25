import { Router } from "express";
import { createJob, deleteJob, getAllJobs, getJobsById, updateJobs } from "../../controllers/jobs.controller";
import { authToken } from "../../middleware/auth.middleware";
import { adminCheck } from "../../middleware/admin.middleware";


const router = Router();

router.get('/:id', getJobsById);

router.post('/', authToken, adminCheck, createJob)

router.put('/:id', authToken, adminCheck, updateJobs);

router.delete('/:id', authToken, adminCheck, deleteJob);

router.get('/', authToken, adminCheck, getAllJobs);

export default router;