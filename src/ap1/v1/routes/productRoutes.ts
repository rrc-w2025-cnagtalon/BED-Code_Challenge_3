import { Router } from "express";
import { createProductHandler } from "../controllers/productController";


const router = Router();

router.post("/", createProductHandler);

export default router;