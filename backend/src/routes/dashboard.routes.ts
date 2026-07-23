// import { Router } from "express";
// import { authenticate } from "../middleware/auth.middleware";
// import { getDashboard } from "../controllers/dashboard.controller";

// const router = Router();

// router.get("/", authenticate, getDashboard);

// export default router;

import { Router } from "express";

import {
  authenticate,
  authorize
} from "../middleware/auth.middleware";

import {
  getDashboard
} from "../controllers/dashboard.controller";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize(
    "ADMIN",
    "SALES",
    "WAREHOUSE",
    "ACCOUNTS"
  ),
  getDashboard
);

export default router;