import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getProducts = async (req: Request, res: Response) => {
  try {
    const { search } = req.query;

    const products = await prisma.product.findMany({
      where: search
        ? {
            OR: [
              {
                name: {
                  contains: String(search),
                  mode: "insensitive"
                }
              },
              {
                sku: {
                  contains: String(search),
                  mode: "insensitive"
                }
              }
            ]
          }
        : {},
      orderBy: {
        createdAt: "desc"
      }
    });

    res.status(200).json({
      count: products.length,
      products
    });
  } catch (error) {
    console.error("GET PRODUCTS ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch products"
    });
  }
};

export const getProductById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const product = await prisma.product.findUnique({
      where: {
        id
      },
      include: {
        stockMovements: {
          orderBy: {
            createdAt: "desc"
          }
        }
      }
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("GET PRODUCT ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch product"
    });
  }
};

export const createProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      name,
      sku,
      category,
      unitPrice,
      currentStock,
      minimumStock,
      warehouseLocation
    } = req.body;

    if (
      !name ||
      !sku ||
      !category ||
      unitPrice === undefined ||
      !warehouseLocation
    ) {
      return res.status(400).json({
        message:
          "Name, SKU, category, unit price and warehouse location are required"
      });
    }

    const product = await prisma.product.create({
      data: {
        name,
        sku,
        category,
        unitPrice: Number(unitPrice),
        currentStock: Number(currentStock) || 0,
        minimumStock: Number(minimumStock) || 10,
        warehouseLocation,
        createdById: req.user!.userId
      }
    });

    res.status(201).json({
      message: "Product created successfully",
      product
    });
  } catch (error: any) {
    console.error("CREATE PRODUCT ERROR:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        message: "SKU already exists"
      });
    }

    res.status(500).json({
      message: "Failed to create product"
    });
  }
};

export const updateProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const product = await prisma.product.update({
      where: {
        id
      },
      data: {
        ...req.body,
        unitPrice:
          req.body.unitPrice !== undefined
            ? Number(req.body.unitPrice)
            : undefined,
        currentStock:
          req.body.currentStock !== undefined
            ? Number(req.body.currentStock)
            : undefined,
        minimumStock:
          req.body.minimumStock !== undefined
            ? Number(req.body.minimumStock)
            : undefined
      }
    });

    res.status(200).json({
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR:", error);

    res.status(500).json({
      message: "Failed to update product"
    });
  }
};


export const deleteProduct = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(400).json({
        message: "Invalid product ID"
      });
    }

    const product = await prisma.product.findUnique({
      where: { id }
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const stockMovementCount =
      await prisma.stockMovement.count({
        where: {
          productId: id
        }
      });

    if (stockMovementCount > 0) {
      return res.status(409).json({
        message:
          "Cannot delete this product because stock movement history exists"
      });
    }

    await prisma.product.delete({
      where: { id }
    });

    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    console.error("DELETE PRODUCT ERROR:", error);

    res.status(500).json({
      message: "Failed to delete product"
    });
  }
};