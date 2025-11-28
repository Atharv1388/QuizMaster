import { Router } from "express";
import { createResult, getResultsByEmail } from "../controllers/results.js";

const router = Router();

router.post("/", createResult);
export default router;
