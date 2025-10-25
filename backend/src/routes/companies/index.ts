import { Router } from "express";
import { createCompanies, deleteCompanies, getCompaniesById, listCompanies, updateCompanies } from "../../controllers/companies.controller";
import { authToken } from "../../middleware/auth.middleware";
import { adminCheck } from "../../middleware/admin.middleware";

const router = Router();

router.get('/', listCompanies);

router.get('/:id', getCompaniesById);

router.post('/', authToken, adminCheck, createCompanies);

router.delete('/:id', authToken, adminCheck, deleteCompanies);

router.put('/:id', authToken, adminCheck, updateCompanies);
export default router;