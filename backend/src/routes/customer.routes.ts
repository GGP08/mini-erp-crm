// import { Router } from "express";

// import {
//   getCustomers,
//   getCustomerById,
//   createCustomer,
//   updateCustomer,
//   deleteCustomer
// } from "../controllers/customer.controller";

// import { authenticate } from "../middleware/auth.middleware";

// const router = Router();

// router.get("/", authenticate, getCustomers);
// router.get("/:id", authenticate, getCustomerById);
// router.post("/", authenticate, createCustomer);
// router.put("/:id", authenticate, updateCustomer);
// router.delete("/:id", authenticate, deleteCustomer);
// export default router;



import { Router } from "express";

import {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
} from "../controllers/customer.controller";

import {
  authenticate,
  authorize
} from "../middleware/auth.middleware";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize("ADMIN", "SALES"),
  getCustomers
);

router.get(
  "/:id",
  authenticate,
  authorize("ADMIN", "SALES", "WAREHOUSE"),
  getCustomerById
);

router.post(
  "/",
  authenticate,
  authorize("ADMIN", "SALES"),
  createCustomer
);

router.put(
  "/:id",
  authenticate,
  authorize("ADMIN", "SALES"),
  updateCustomer
);

router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  deleteCustomer
);

export default router;