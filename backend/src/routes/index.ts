import { Router } from "express"
import authRouter from "./auth/index"
import companiesRouter from "./companies/index"
import jobsRouter from "./jobs/index"
import applicationsRouter from "./applications/index"
const router = Router();



router.use('/auth', authRouter);

router.use('/companies', companiesRouter);

router.use('/jobs', jobsRouter);

router.use('/applications', applicationsRouter);


export default router;
