import { Router } from "express";
import {
  getProducts,
  getProduct,
  createProduct,
  deleteProduct,
} from "../controllers/products.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

router.get("/", getProducts);
router.get("/:id", getProduct);

// Las operaciones que modifican datos requieren estar autenticado
router.post("/create", verifyToken, createProduct);
router.delete("/:id", verifyToken, deleteProduct);

export default router;
