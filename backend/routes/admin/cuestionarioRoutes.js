import express from "express";
import { saveCuestionario } from "../../controllers/admin/cuestionario.js";

const router = express.Router();

router.post("/save", saveCuestionario);

export default router;
