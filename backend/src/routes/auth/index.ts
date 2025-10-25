import { Router } from "express";
import { deleteUser, getAllUsers, login, modifyUser, register } from "../../controllers/auth.controller";
import { authToken } from "../../middleware/auth.middleware";
import { adminCheck } from "../../middleware/admin.middleware";

const router = Router();

router.post("/register", register);

router.put("/login", login);

router.get("/", authToken, adminCheck, getAllUsers);

router.delete("/", authToken, adminCheck, deleteUser);

router.put("/", modifyUser);
export default router;
