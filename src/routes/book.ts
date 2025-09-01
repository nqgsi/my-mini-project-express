import express from "express";
import {
  getAllBooks,
  createBook,
  updateBook,
  deleteBook,
  getBookById,
} from "../controllers/book";
import { upload } from "../middlewares/multer";

const router = express.Router();
router.get("/", getAllBooks);
router.post("/", upload.single("image"), createBook);
router.get("/:id", getBookById);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);
export default router;
