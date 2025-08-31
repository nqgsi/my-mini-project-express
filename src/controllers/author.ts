import { Request, Response } from "express";
import Author from "../models/Author";
export const getAllAuthors = async (req: Request, res: Response) => {
  try {
    const author = await Author.find().populate("Book");
    res.status(200).json(author);
  } catch (error) {
    console.log("🚀 ~  ~ error:", error);
    res.status(500).json({ message: "Error fetching authors" });
  }
};
export const createNewAuthor = async (req: Request, res: Response) => {
  try {
    const { name, country, booksId } = req.body;

    const author = await Author.create({
      name,
      country,
      books: booksId,
    });

    const populatedAuthor = await author.populate("Book");

    return res.status(201).json(populatedAuthor);
  } catch (error) {
    console.error("🚀 ~ createNewAuthor error:", error);
    return res.status(500).json({ message: "Error creating author" });
  }
};
