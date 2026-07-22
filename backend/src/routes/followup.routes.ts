import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";

import {
  createFollowUp,
  getCustomerFollowUps
} from "../controllers/followup.controller";

const router = Router();

router.post("/", authenticate, createFollowUp);

router.get(
  "/customer/:customerId",
  authenticate,
  getCustomerFollowUps
);

export default router;