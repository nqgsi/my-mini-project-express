import { model, Schema } from "mongoose";
const bookSchema = new Schema({
  title: { type: String, required: true },
  category: [{ type: Schema.ObjectId, ref: "Category" }],
  author: { type: Schema.ObjectId, ref: "Author", required: true },
  image: { type: String },
});

const Book = model("Book", bookSchema);
export default Book;
