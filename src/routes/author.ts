import express from "express";

import { createNewAuthor, getAllAuthors } from "../controllers/author";
const router = express.Router();
router.get("/", getAllAuthors);
router.post("/", createNewAuthor);
export default router;
