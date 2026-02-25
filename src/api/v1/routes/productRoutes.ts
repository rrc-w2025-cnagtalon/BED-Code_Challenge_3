import { Router } from "express";
import { createProductHandler } from "../controllers/productController";
import { validateRequest } from "../middleware/validateRequest";
import { createProductSchema } from "../validation/productValidation";


const router = Router();

router.post("/", validateRequest({ body: createProductSchema.body }), createProductHandler);

export default router;