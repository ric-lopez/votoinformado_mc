import express from "express";
import { getPersona } from "../controllers/persona.js";

const router = express.Router();

router.post("/persona", getPersona);

export default router;
