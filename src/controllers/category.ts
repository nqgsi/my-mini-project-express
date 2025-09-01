import { Request, Response } from "express";
import Category from "../models/Category";
import Book from "../models/Book";

export const getAllCategories = async (req: Request, res: Response) => {
  try {
    const categories = await Category.find().populate({
      path: "books",
      populate: [
        { path: "author" }, // populate author inside each book
        { path: "category" }, // populate categories inside each book
      ],
    });

    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: "Error fetching categories", error: err });
  }
};

export const getCategoryById = async (req: Request, res: Response) => {
  try {
    const category = await Category.findById(req.params.id).populate({
      path: "books",
      populate: [{ path: "author" }, { path: "category" }],
    });

    if (!category)
      return res.status(404).json({ message: "Category not found" });

    res.json(category);
  } catch (err) {
    res.status(500).json({ message: "Error fetching category", error: err });
  }
};

export const createCategory = async (req: Request, res: Response) => {
  try {
    const newCategory = new Category({
      name: req.body.name,
      books: req.body.books,
    });
    const saved = await newCategory.save();

    if (saved.books?.length) {
      await Book.updateMany(
        { _id: { $in: saved.books } },
        { $push: { category: saved._id } }
      );
    }

    const populatedCategory = await Category.findById(saved._id).populate({
      path: "books",
      populate: [{ path: "author" }, { path: "category" }],
    });

    res.status(201).json(populatedCategory);
  } catch (err) {
    res.status(400).json({ message: "Error creating category", error: err });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const updated = await Category.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    if (!updated)
      return res.status(404).json({ message: "Category not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating category" });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const deleted = await Category.findByIdAndDelete(req.params.id);
    if (!deleted)
      return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting category" });
  }
};
