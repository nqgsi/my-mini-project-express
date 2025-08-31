import { NextFunction, Request, Response } from "express";
import Book from "../models/Book";
export const getAllBookss = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const book = await Book.find().populate("Author");
    res.status(200).json(book);
  } catch (error) {
    console.log("🚀 ~ error:", error);
    res.status(500).json({ message: "Error fetching books" });
  }
};
export const createbook = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const book = await Book.create({ ...req.body, author: req.body.authorId });
    const populatedBook = await book.populate("author");
    res.status(201).json(populatedBook);
  } catch (error) {
    next(error);
  }
};
