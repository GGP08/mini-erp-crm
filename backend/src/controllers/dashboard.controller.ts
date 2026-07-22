import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getDashboard = async (req: Request, res: Response) => {
  try {
    const [
      totalCustomers,
      totalProducts,
      lowStockProducts,
      totalChallans,
      pendingFollowUps,
      recentStockMovements,
      recentChallans
    ] = await Promise.all([
      prisma.customer.count(),

      prisma.product.count(),

      prisma.product.findMany({
        where: {
          currentStock: {
            lte: prisma.product.fields.minimumStock
          }
        },
        orderBy: {
          currentStock: "asc"
        },
        take: 5
      }),

      prisma.challan.count(),

      prisma.customer.findMany({
        where: {
          followUpDate: {
            not: null
          }
        },
        orderBy: {
          followUpDate: "asc"
        },
        take: 5
      }),

      prisma.stockMovement.findMany({
        orderBy: {
          createdAt: "desc"
        },
        take: 5,
        include: {
          product: {
            select: {
              name: true,
              sku: true
            }
          },
          createdBy: {
            select: {
              name: true
            }
          }
        }
      }),

      prisma.challan.findMany({
        orderBy: {
          createdAt: "desc"
        },
        take: 5,
        include: {
          customer: {
            select: {
              name: true,
              businessName: true
            }
          }
        }
      })
    ]);

    res.json({
      summary: {
        totalCustomers,
        totalProducts,
        lowStockCount: lowStockProducts.length,
        totalChallans,
        pendingFollowUps: pendingFollowUps.length
      },
      lowStockProducts,
      pendingFollowUps,
      recentStockMovements,
      recentChallans
    });

  } catch (error) {
    console.error("DASHBOARD ERROR:", error);

    res.status(500).json({
      message: "Failed to load dashboard"
    });
  }
};