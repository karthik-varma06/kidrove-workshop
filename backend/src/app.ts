import express from "express";
import cors from "cors";
import enquiryRoutes from "./routes/enquiry.routes.js";
import { errorHandler, notFound } from "./middleware/error.js";

const app = express();

const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

app.use(
  cors({
    origin: [clientUrl],
    credentials: true
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "API is running"
  });
});

app.use("/api", enquiryRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
