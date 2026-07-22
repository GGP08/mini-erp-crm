import "dotenv/config";
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash(
    "Password123",
    10
  );

  const users = [
    {
      name: "Admin User",
      email: "admin@erp.com",
      role: Role.ADMIN
    },
    {
      name: "Sales User",
      email: "sales@erp.com",
      role: Role.SALES
    },
    {
      name: "Warehouse User",
      email: "warehouse@erp.com",
      role: Role.WAREHOUSE
    },
    {
      name: "Accounts User",
      email: "accounts@erp.com",
      role: Role.ACCOUNTS
    }
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: {
        email: user.email
      },
      update: {},
      create: {
        name: user.name,
        email: user.email,
        password,
        role: user.role
      }
    });
  }

  console.log("Users created successfully");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });