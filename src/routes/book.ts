import express from "express";
import { getAllBookss, createbook } from "../controllers/book";

const router = express.Router();
router.get("/", getAllBookss);
router.post("/", createbook);
export default router;
