import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "default-secret";

export const hashPassword = async (password: string) => {
  return bcrypt.hash(password, 10);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string
) => {
  return bcrypt.compare(password, hashedPassword);
};

export const generateToken = (userId: number, role: string) => {
  return jwt.sign(
    {
      userId,
      role
    },
    JWT_SECRET,
    {
      expiresIn: "1d"
    }
  );
};