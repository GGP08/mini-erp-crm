import { Request, Response } from "express";
import prisma  from "../config/prisma";

export const stockIn = async (req: Request, res: Response) => {
  try {
    const { productId, quantity, reason } = req.body;

    const product = await prisma.product.update({
      where: { id: productId },
      data: {
        currentStock: {
          increment: quantity
        }
      }
    });

    const movement = await prisma.stockMovement.create({
      data: {
        productId,
        quantity,
        type: "IN",
        reason,
        createdById: (req as any).user.userId
      }
    });

    res.status(201).json({
      message: "Stock added successfully",
      product,
      movement
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Stock IN failed" });
  }
};

export const stockOut = async (req: Request, res: Response) => {
  try {
    const { productId, quantity, reason } = req.body;

    const product = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.currentStock < quantity) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    const updatedProduct = await prisma.product.update({
      where: { id: productId },
      data: {
        currentStock: {
          decrement: quantity
        }
      }
    });

    const movement = await prisma.stockMovement.create({
      data: {
        productId,
        quantity,
        type: "OUT",
        reason,
        createdById: (req as any).user.userId
      }
    });

    res.status(201).json({
      message: "Stock removed successfully",
      product: updatedProduct,
      movement
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Stock OUT failed" });
  }
};


export const getStockMovements = async (req: Request, res: Response) => {
  try {
    const movements = await prisma.stockMovement.findMany({
      include: {
        product: true,
        createdBy: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    res.json({
      count: movements.length,
      movements
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Failed to fetch stock movements"
    });
  }
};