import { Router } from "express";
import userRoutes from './user.js'
import blogRoutes from './BlogRoutes.js'
const router = Router();

router.use("/api/user", userRoutes);
router.use("/api/blog", blogRoutes);

export default router;