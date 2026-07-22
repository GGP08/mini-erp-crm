import { Request, Response } from "express";
import prisma from "../config/prisma";

export const createFollowUp = async (req: Request, res: Response) => {
  try {
    const { customerId, note } = req.body;

    if (!customerId || !note) {
      return res.status(400).json({
        message: "Customer ID and note are required"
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

    const followUp = await prisma.followUp.create({
      data: {
        customerId,
        note,
        createdById: (req as any).user.userId
      },
      include: {
        customer: true,
        createdBy: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    res.status(201).json({
      message: "Follow-up created successfully",
      followUp
    });
  } catch (error) {
    console.error("CREATE FOLLOW-UP ERROR:", error);

    res.status(500).json({
      message: "Failed to create follow-up"
    });
  }
};

export const getCustomerFollowUps = async (
  req: Request,
  res: Response
) => {
  try {
    const customerId = Number(req.params.customerId);

    const followUps = await prisma.followUp.findMany({
      where: {
        customerId
      },
      include: {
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
      count: followUps.length,
      followUps
    });
  } catch (error) {
    console.error("GET FOLLOW-UPS ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch follow-ups"
    });
  }
};