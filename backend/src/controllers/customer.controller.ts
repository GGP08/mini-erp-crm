import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getCustomers = async (req: Request, res: Response) => {
  try {
    const { search, status } = req.query;

    const customers = await prisma.customer.findMany({
      where: {
        AND: [
          search
            ? {
                OR: [
                  {
                    name: {
                      contains: String(search),
                      mode: "insensitive"
                    }
                  },
                  {
                    mobile: {
                      contains: String(search)
                    }
                  },
                  {
                    businessName: {
                      contains: String(search),
                      mode: "insensitive"
                    }
                  }
                ]
              }
            : {},

          status
            ? {
                status: String(status) as any
              }
            : {}
        ]
      },
      orderBy: {
        createdAt: "desc"
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    res.status(200).json({
      count: customers.length,
      customers
    });
  } catch (error) {
    console.error("GET CUSTOMERS ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch customers"
    });
  }
};

export const getCustomerById = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const customer = await prisma.customer.findUnique({
      where: {
        id
      },
      include: {
        followUps: {
          orderBy: {
            createdAt: "desc"
          }
        },
        createdBy: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    res.status(200).json(customer);
  } catch (error) {
    console.error("GET CUSTOMER ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch customer"
    });
  }
};

export const createCustomer = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      name,
      mobile,
      email,
      businessName,
      gstNumber,
      customerType,
      address,
      status,
      followUpDate,
      notes
    } = req.body;

    if (!name || !mobile || !businessName || !address || !customerType) {
      return res.status(400).json({
        message:
          "Name, mobile, business name, address and customer type are required"
      });
    }

    const customer = await prisma.customer.create({
      data: {
        name,
        mobile,
        email,
        businessName,
        gstNumber,
        customerType,
        address,
        status,
        followUpDate: followUpDate
          ? new Date(followUpDate)
          : new Date(),
        notes,
        createdById: req.user!.userId
      }
    });

    res.status(201).json({
      message: "Customer created successfully",
      customer
    });
  } catch (error) {
    console.error("CREATE CUSTOMER ERROR:", error);

    res.status(500).json({
      message: "Failed to create customer"
    });
  }
};

export const updateCustomer = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const customer = await prisma.customer.update({
      where: {
        id
      },
      data: {
        ...req.body,
        followUpDate: req.body.followUpDate
          ? new Date(req.body.followUpDate)
          : undefined
      }
    });

    res.status(200).json({
      message: "Customer updated successfully",
      customer
    });
  } catch (error) {
    console.error("UPDATE CUSTOMER ERROR:", error);

    res.status(500).json({
      message: "Failed to update customer"
    });
  }
};



export const deleteCustomer = async (
  req: Request,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const customer = await prisma.customer.findUnique({
      where: { id }
    });

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    await prisma.customer.delete({
      where: { id }
    });

    res.status(200).json({
      message: "Customer deleted successfully"
    });

  } catch (error) {
    console.error("DELETE CUSTOMER ERROR:", error);

    res.status(500).json({
      message: "Failed to delete customer"
    });
  }
};