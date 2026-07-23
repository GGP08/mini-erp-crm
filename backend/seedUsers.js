const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function createUsers() {
  const password = await bcrypt.hash("Password123", 10);

  await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@example.com",
      password,
      role: "ADMIN"
    }
  });

  await prisma.user.upsert({
    where: { email: "sales@example.com" },
    update: {},
    create: {
      name: "Sales User",
      email: "sales@example.com",
      password,
      role: "SALES"
    }
  });

  await prisma.user.upsert({
    where: { email: "warehouse@example.com" },
    update: {},
    create: {
      name: "Warehouse User",
      email: "warehouse@example.com",
      password,
      role: "WAREHOUSE"
    }
  });

  await prisma.user.upsert({
    where: { email: "accounts@example.com" },
    update: {},
    create: {
      name: "Accounts User",
      email: "accounts@example.com",
      password,
      role: "ACCOUNTS"
    }
  });

  console.log("Test users created successfully");

  await prisma.$disconnect();
}

createUsers();