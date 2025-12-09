import express from 'express';
import bookController from '../controllers/bookController.js';

const router = express.Router();

// define some routes for book controller
router.get('/', bookController.getAllBooks);
router.get("/:id", bookController.getBookById);
router.put("/:id", bookController.updateBook);
router.post("/", bookController.putBook);
router.delete("/:id", bookController.deleteBook);

export default router;