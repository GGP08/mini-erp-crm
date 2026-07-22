import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { createChallan, confirmChallan, getChallans} from "../controllers/challan.controller";

const router = Router();

router.post("/", authenticate, createChallan);
router.patch("/:id/confirm", authenticate, confirmChallan);
router.get(
  "/",
  authenticate,
  getChallans
);
export default router;