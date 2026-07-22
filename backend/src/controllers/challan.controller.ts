import { Request, Response } from "express";
import prisma from "../config/prisma";

export const createChallan = async (req: Request, res: Response) => {
  try {
    const { customerId, items } = req.body;

    if (!customerId || !items || items.length === 0) {
      return res.status(400).json({
        message: "Customer and items are required"
      });
    }

    const customer = await prisma.customer.findUnique({
      where: { id: customerId }
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    const challanNumber = `CH-${Date.now()}`;

    let totalQuantity = 0;

    const challanItems = [];

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId }
      });

      if (!product) {
        return res.status(404).json({
          message: `Product ${item.productId} not found`
        });
      }

      totalQuantity += item.quantity;

      challanItems.push({
        productId: product.id,
        productName: product.name,
        sku: product.sku,
        unitPrice: product.unitPrice,
        quantity: item.quantity
      });
    }

    const challan = await prisma.challan.create({
      data: {
        challanNumber,
        customerId,
        createdById: (req as any).user.userId,
        totalQuantity,
        items: {
          create: challanItems
        }
      },
      include: {
        customer: true,
        items: true
      }
    });

    res.status(201).json({
      message: "Challan created successfully",
      challan
    });
  } catch (error) {
    console.error("CREATE CHALLAN ERROR:", error);

    res.status(500).json({
      message: "Failed to create challan"
    });
  }
};

export const confirmChallan = async (req: Request, res: Response) => {
  try {
    const challanId = Number(req.params.id);

    const challan = await prisma.challan.findUnique({
      where: { id: challanId },
      include: {
        items: true
      }
    });

    if (!challan) {
      return res.status(404).json({
        message: "Challan not found"
      });
    }

    if (challan.status !== "DRAFT") {
      return res.status(400).json({
        message: "Only draft challans can be confirmed"
      });
    }

    // Check stock availability
    for (const item of challan.items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId }
      });

      if (!product) {
        return res.status(404).json({
          message: `Product ${item.productId} not found`
        });
      }

      if (product.currentStock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`
        });
      }
    }

    // Reduce stock and create movement
    for (const item of challan.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          currentStock: {
            decrement: item.quantity
          }
        }
      });

      await prisma.stockMovement.create({
        data: {
          productId: item.productId,
          quantity: item.quantity,
          type: "OUT",
          reason: `Challan ${challan.challanNumber}`,
          createdById: (req as any).user.userId
        }
      });
    }

    const confirmedChallan = await prisma.challan.update({
      where: { id: challanId },
      data: {
        status: "CONFIRMED"
      },
      include: {
        customer: true,
        items: true
      }
    });

    res.json({
      message: "Challan confirmed successfully",
      challan: confirmedChallan
    });
  } catch (error) {
    console.error("CONFIRM CHALLAN ERROR:", error);

    res.status(500).json({
      message: "Failed to confirm challan"
    });
  }
};



export const getChallans = async (
  req: Request,
  res: Response
) => {
  try {
    const challans = await prisma.challan.findMany({
      include: {
        customer: true,
        items: true,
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

    res.status(200).json({
      count: challans.length,
      challans
    });

  } catch (error) {
    console.error(
      "GET CHALLANS ERROR:",
      error
    );

    res.status(500).json({
      message: "Failed to fetch challans"
    });
  }
};