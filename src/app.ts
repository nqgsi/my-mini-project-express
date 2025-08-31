import express from "express";
import connectDb from "./connectDb";
import path from "path";
import morgan from "morgan";
import cors from "cors";
import errorHandler from "./middlewares/errorHandlerMiddleWare";
import notFoundHandler from "./middlewares/notFoundMiddleWare";
import AuthorRouter from "./routes/author";
import BookRouter from "./routes/book";
const app = express();
const PORT = 8000;

app.use(express.json());
app.use("/media", express.static(path.join(__dirname, "../media")));
app.use(morgan("dev"));
app.use(cors());
app.use("/authors", AuthorRouter);
app.use("/books", BookRouter);
app.use(notFoundHandler);
app.use(errorHandler);
connectDb();
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
