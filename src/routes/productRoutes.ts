import { Router } from "express";
// Importe também a função getProductById
import { getAllProducts, getProductById } from "../controllers/productController";

const router = Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById); // <- Correção aplicada aqui

export default router;
