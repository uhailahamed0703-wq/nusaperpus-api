
import * as bookService from '../services/book.service.js';

// GET /api/books
export const index = async (req, res) => {
  const books = await bookService.listBooks();
  res.status(200).json(books);
};

// GET /api/books/:id
export const show = async (req, res) => {
  const id = Number(req.params.id);

  const book = await bookService.getBook(id);

  res.status(200).json(book);
};

// POST /api/books
export const store = async (req, res) => {
  const book = await bookService.createBook(req.body);

  res.status(201).json(book);
};

// PUT /api/books/:id
export const update = async (req, res) => {
  const id = Number(req.params.id);

  const book = await bookService.updateBook(id, req.body);

  res.status(200).json(book);
};
