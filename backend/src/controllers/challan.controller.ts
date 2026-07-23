import { Request, Response } from "express";
import prisma from "../config/prisma";

export const createChallan = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      customerId,
      items
    } = req.body;

    if (
      !customerId ||
      !items ||
      items.length === 0
    ) {
      return res.status(400).json({
        message:
          "Customer and items are required"
      });
    }

    const customer =
      await prisma.customer.findUnique({
        where: {
          id: customerId
        }
      });

    if (!customer) {
      return res.status(404).json({
        message:
          "Customer not found"
      });
    }

    const challanNumber =
      `CH-${Date.now()}`;

    let totalQuantity = 0;

    const challanItems = [];

    for (
      const item of items
    ) {
      const product =
        await prisma.product.findUnique({
          where: {
            id: item.productId
          }
        });

      if (!product) {
        return res.status(404).json({
          message:
            `Product ${item.productId} not found`
        });
      }

      totalQuantity +=
        item.quantity;

      challanItems.push({
        productId:
          product.id,

        productName:
          product.name,

        sku:
          product.sku,

        unitPrice:
          product.unitPrice,

        quantity:
          item.quantity
      });
    }

    const challan =
      await prisma.challan.create({
        data: {
          challanNumber,

          customerId,

          createdById:
            (req as any).user.userId,

          totalQuantity,

          items: {
            create:
              challanItems
          }
        },

        include: {
          customer: true,
          items: true
        }
      });

    res.status(201).json({
      message:
        "Challan created successfully",

      challan
    });

  } catch (error) {

    console.error(
      "CREATE CHALLAN ERROR:",
      error
    );

    res.status(500).json({
      message:
        "Failed to create challan"
    });
  }
};


export const confirmChallan = async (
  req: Request,
  res: Response
) => {

  try {

    const challanId =
      Number(req.params.id);

    const challan =
      await prisma.challan.findUnique({

        where: {
          id: challanId
        },

        include: {
          items: true
        }
      });

    if (!challan) {

      return res.status(404).json({
        message:
          "Challan not found"
      });
    }

    if (
      challan.status !==
      "DRAFT"
    ) {

      return res.status(400).json({
        message:
          "Only draft challans can be confirmed"
      });
    }

    // CHECK STOCK

    for (
      const item of challan.items
    ) {

      const product =
        await prisma.product.findUnique({

          where: {
            id: item.productId
          }
        });

      if (!product) {

        return res.status(404).json({
          message:
            `Product ${item.productId} not found`
        });
      }

      if (
        product.currentStock <
        item.quantity
      ) {

        return res.status(400).json({
          message:
            `Insufficient stock for ${product.name}`
        });
      }
    }

    // REDUCE STOCK

    for (
      const item of challan.items
    ) {

      await prisma.product.update({

        where: {
          id: item.productId
        },

        data: {

          currentStock: {
            decrement:
              item.quantity
          }
        }
      });

      await prisma.stockMovement.create({

        data: {

          productId:
            item.productId,

          quantity:
            item.quantity,

          type:
            "OUT",

          reason:
            `Challan ${challan.challanNumber}`,

          createdById:
            (req as any).user.userId
        }
      });
    }

    const confirmedChallan =
      await prisma.challan.update({

        where: {
          id: challanId
        },

        data: {

          status:
            "CONFIRMED"
        },

        include: {

          customer: true,
          items: true
        }
      });

    res.json({

      message:
        "Challan confirmed successfully",

      challan:
        confirmedChallan
    });

  } catch (error) {

    console.error(
      "CONFIRM CHALLAN ERROR:",
      error
    );

    res.status(500).json({

      message:
        "Failed to confirm challan"
    });
  }
};





export const cancelChallan = async (
  req: Request,
  res: Response
) => {
  try {
    const challanId = Number(
      req.params.id
    );

    const challan =
      await prisma.challan.findUnique({
        where: {
          id: challanId
        }
      });

    if (!challan) {
      return res.status(404).json({
        message:
          "Challan not found"
      });
    }

    if (
      challan.status !==
      "DRAFT"
    ) {
      return res.status(400).json({
        message:
          "Only draft challans can be cancelled"
      });
    }

    const cancelledChallan =
      await prisma.challan.update({
        where: {
          id: challanId
        },

        data: {
          status:
            "CANCELLED"
        }
      });

    res.json({
      message:
        "Challan cancelled successfully",

      challan:
        cancelledChallan
    });

  } catch (error) {

    console.error(
      "CANCEL CHALLAN ERROR:",
      error
    );

    res.status(500).json({
      message:
        "Failed to cancel challan"
    });
  }
};


// GET CHALLANS
// WITH PAGINATION + SEARCH + FILTER

export const getChallans = async (

  req: Request,
  res: Response

) => {

  try {

    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 10;

    const search =
      String(
        req.query.search || ""
      );

    const status =
      String(
        req.query.status || ""
      );

    const skip =
      (page - 1) * limit;


    // SEARCH CONDITION

    const where: any = {};

    if (status) {

      where.status =
        status;
    }

    if (search) {

      where.OR = [

        {
          challanNumber: {
            contains:
              search,
            mode:
              "insensitive"
          }
        },

        {
          customer: {

            name: {
              contains:
                search,
              mode:
                "insensitive"
            }
          }
        },

        {
          customer: {

            businessName: {
              contains:
                search,
              mode:
                "insensitive"
            }
          }
        }
      ];
    }


    // TOTAL COUNT

    const totalCount =
      await prisma.challan.count({

        where
      });


    // GET CHALLANS

    const challans =
      await prisma.challan.findMany({

        where,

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

          createdAt:
            "desc"
        },

        skip,

        take:
          limit
      });


    const totalPages =
      Math.ceil(
        totalCount /
        limit
      );


    res.status(200).json({

      count:
        challans.length,

      totalCount,

      currentPage:
        page,

      totalPages,

      challans
    });


  } catch (error) {

    console.error(

      "GET CHALLANS ERROR:",

      error
    );

    res.status(500).json({

      message:
        "Failed to fetch challans"
    });
  }
};