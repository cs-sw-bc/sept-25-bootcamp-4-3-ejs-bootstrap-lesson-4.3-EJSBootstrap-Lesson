import { Router } from "express";
import { list } from "../controllers/recipes.js";

const router = Router();

router.get("/recipes", list);

export default router;
