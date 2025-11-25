import { Router } from "express";
import {
  createBookHandler,
  deleteBookHandler,
  getBookById,
  getBooks,
  updateBookHandler,
} from "../controllers/bookController.mjs";

const router = Router();

router.get("/", getBooks);
router.get("/:id", getBookById);
router.post("/", createBookHandler);
router.put("/:id", updateBookHandler);
router.delete("/:id", deleteBookHandler);

export default router;
