import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  stockIn,
  stockOut,
  getStockMovements
} from "../controllers/stock.controller";

const router = Router();

router.post("/in", authenticate, stockIn);
router.post("/out", authenticate, stockOut);
router.get("/movements", authenticate, getStockMovements);

export default router;