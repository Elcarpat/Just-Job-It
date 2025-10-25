import { Router } from "express"
import { authToken } from "../../middleware/auth.middleware";
import { createApply, deleteApplications, getApplicationCoverLetter, getApplicationCV, getUserApplications } from "../../controllers/apply.controller";
import { uploadMiddleware } from "../../middleware/apply.middleware";
import { adminCheck } from "../../middleware/admin.middleware";

const router = Router();

router.post('/', authToken , uploadMiddleware, createApply);

router.get('/user/:userid', getUserApplications);

router.get('/:id/cv', authToken, getApplicationCV);

router.get('/:id/cover-letter', authToken, getApplicationCoverLetter);

router.delete('/:id', authToken, adminCheck, deleteApplications);


export default router;