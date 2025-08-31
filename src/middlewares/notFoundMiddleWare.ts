import { NextFunction, Request, Response } from "express";

const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  res.status(404).json({ message: "Something went wrong" });
};

export default notFoundHandler;
