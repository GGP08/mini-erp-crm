// import { Router } from "express";
// import { authenticate } from "../middleware/auth.middleware";

// import {
//   createFollowUp,
//   getCustomerFollowUps
// } from "../controllers/followup.controller";

// const router = Router();

// router.post("/", authenticate, createFollowUp);

// router.get(
//   "/customer/:customerId",
//   authenticate,
//   getCustomerFollowUps
// );

// export default router;


import { Router } from "express";

import {
  createFollowUp,
  getCustomerFollowUps
} from "../controllers/followup.controller";

import {
  authenticate,
  authorize
} from "../middleware/auth.middleware";

const router = Router();

const salesAccess = [
  "ADMIN",
  "SALES"
];

router.post(
  "/",
  authenticate,
  authorize(...salesAccess),
  createFollowUp
);

router.get(
  "/customer/:customerId",
  authenticate,
  authorize(...salesAccess),
  getCustomerFollowUps
);

export default router;