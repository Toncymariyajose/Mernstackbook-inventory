import express from "express";
import { addBook, getBooks, updateBook, deleteBook } from "../controllers/bookController.js";

const router = express.Router();

// POST /api/books -> add a new book
router.post("/", addBook);

// GET /api/books -> get all books
router.get("/", getBooks);

// PUT /api/books/:id -> update book
router.put("/:id", updateBook);

// DELETE /api/books/:id -> delete book
router.delete("/:id", deleteBook);

export default router;
