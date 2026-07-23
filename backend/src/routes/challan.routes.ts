// import { Router } from "express";
// import { authenticate } from "../middleware/auth.middleware";
// import { createChallan, confirmChallan, getChallans} from "../controllers/challan.controller";

// const router = Router();

// router.post("/", authenticate, createChallan);
// router.patch("/:id/confirm", authenticate, confirmChallan);
// router.get(
//   "/",
//   authenticate,
//   getChallans
// );
// export default router;



import { Router } from "express";

import {
  createChallan,
  confirmChallan,
  cancelChallan,
  getChallans
} from "../controllers/challan.controller";

import {
  authenticate,
  authorize
} from "../middleware/auth.middleware";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("ADMIN", "SALES"),
  createChallan
);

router.patch(
  "/:id/confirm",
  authenticate,
  authorize("ADMIN", "SALES"),
  confirmChallan
);

router.patch(
  "/:id/cancel",
  authenticate,
  authorize(
    "ADMIN",
    "SALES"
  ),
  cancelChallan
);

router.get(
  "/",
  authenticate,
  authorize("ADMIN", "SALES", "WAREHOUSE", "ACCOUNTS"),
  getChallans
);

export default router;