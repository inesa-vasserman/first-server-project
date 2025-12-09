import bookModel from "../models/bookModel.js";
import { controllerWrapper } from "../utils/controllerWrapper.js";

const bookController = {
  getAllBooks: controllerWrapper(async (req, res) => {
    const books = await bookModel.getAllBooks();
    res.json(books);
  }),

  getBookById: controllerWrapper(async (req, res) => {
    const book = await bookModel.getBookById(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  }),

  putBook: controllerWrapper(async (req, res) => {
    const newBook = {
      id: Date.now().toString(),
      ...req.body
    };

    const saved = await bookModel.putBook(newBook);
    res.status(201).json(saved);
  }),

  updateBook: controllerWrapper(async (req, res) => {
    const updated = await bookModel.updateBook(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: "Book not found" });
    res.json(updated);
  }),

  deleteBook: controllerWrapper(async (req, res) => {
    const result = await bookModel.deleteBook(req.params.id);
    if (!result) return res.status(404).json({ message: "Book not found" });
    res.json({ message: "Book deleted successfully" });
  })
};

export default bookController;
