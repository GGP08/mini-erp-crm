import dotenv from "dotenv";
import app from "./app";
import customerRoutes from "./routes/customer.routes";
import productRoutes from "./routes/product.routes";
import stockRoutes from "./routes/stock.routes";
import challanRoutes from "./routes/challan.routes";
import followUpRoutes from "./routes/followup.routes";
import dashboardRoutes from "./routes/dashboard.routes";
dotenv.config();


const PORT = process.env.PORT || 5000;
app.use("/api/customers", customerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/stock", stockRoutes);
app.use("/api/challans", challanRoutes);
app.use("/api/followups", followUpRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});