import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Mini ERP CRM API is running",
    status: "success"
  });
});

app.use("/api/auth", authRoutes);

export default app;