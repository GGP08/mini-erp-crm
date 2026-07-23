// import { Router } from "express";

// import {
//   getProducts,
//   getProductById,
//   createProduct,
//   updateProduct,
//   deleteProduct
// } from "../controllers/product.controller";
// import { authenticate } from "../middleware/auth.middleware";

// const router = Router();

// router.get("/", authenticate, getProducts);
// router.get("/:id", authenticate, getProductById);
// router.post("/", authenticate, createProduct);
// router.put("/:id", authenticate, updateProduct);
// router.delete("/:id", authenticate, deleteProduct);

// export default router;


import { Router } from "express";

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
} from "../controllers/product.controller";

import {
  authenticate,
  authorize
} from "../middleware/auth.middleware";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize("ADMIN", "WAREHOUSE"),
  getProducts
);

router.get(
  "/:id",
  authenticate,
  authorize("ADMIN", "WAREHOUSE", "SALES"),
  getProductById
);

router.post(
  "/",
  authenticate,
  authorize("ADMIN", "WAREHOUSE"),
  createProduct
);

router.put(
  "/:id",
  authenticate,
  authorize("ADMIN", "WAREHOUSE"),
  updateProduct
);

router.delete(
  "/:id",
  authenticate,
  authorize("ADMIN"),
  deleteProduct
);

export default router;