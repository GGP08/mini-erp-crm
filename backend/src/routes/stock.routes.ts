// import { Router } from "express";
// import { authenticate } from "../middleware/auth.middleware";
// import {
//   stockIn,
//   stockOut,
//   getStockMovements
// } from "../controllers/stock.controller";

// const router = Router();

// router.post("/in", authenticate, stockIn);
// router.post("/out", authenticate, stockOut);
// router.get("/movements", authenticate, getStockMovements);

// export default router;


import { Router } from "express";

import {
  stockIn,
  stockOut,
  getStockMovements
} from "../controllers/stock.controller";

import {
  authenticate,
  authorize
} from "../middleware/auth.middleware";

const router = Router();

router.post(
  "/in",
  authenticate,
  authorize("ADMIN", "WAREHOUSE"),
  stockIn
);

router.post(
  "/out",
  authenticate,
  authorize("ADMIN", "WAREHOUSE"),
  stockOut
);

router.get(
  "/movements",
  authenticate,
  authorize("ADMIN", "WAREHOUSE"),
  getStockMovements
);

export default router;