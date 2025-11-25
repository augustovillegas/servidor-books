import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/dbConfig.mjs";
import bookRoutes from "./routes/bookRoutes.mjs";
import errorHandler from "./middlewares/errorHandler.mjs";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/books", bookRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Resource not found" });
});

app.use(errorHandler);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server failed to start:", error.message);
    process.exit(1);
  }
};

startServer();
