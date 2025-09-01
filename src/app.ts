import express, { request } from "express";
import connectDb from "./connectDb";
import path from "path";
import morgan from "morgan";
import cors from "cors";
import errorHandler from "./middlewares/errorHandlerMiddleWare";
import notFoundHandler from "./middlewares/notFoundMiddleWare";
import AuthorRouter from "./routes/author";
import BookRouter from "./routes/book";
import CategoryRouter from "./routes/category";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));
app.use(morgan("dev"));
app.use(cors());
app.use("/authors", AuthorRouter);
app.use("/books", BookRouter);
app.use("/category", CategoryRouter);

app.use(notFoundHandler);
app.use(errorHandler);

connectDb();
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
