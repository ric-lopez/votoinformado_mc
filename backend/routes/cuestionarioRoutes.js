import express from "express";
import { saveCuestionario,fetchUserCuestionario } from "../controllers/cuestionario.js";

const router = express.Router();

router.post("/save", saveCuestionario);

router.get("/fetchUserCuestionario", fetchUserCuestionario);



//router.get("/candidates", candidatesCuestionarios);

export default router;
