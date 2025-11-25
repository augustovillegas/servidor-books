import {
  createBook,
  deleteBook,
  getBook,
  listBooks,
  updateBook,
} from "../services/bookService.mjs";

export const getBooks = async (req, res, next) => {
  try {
    const books = await listBooks();
    res.status(200).json(books);
  } catch (error) {
    next(error);
  }
};

export const getBookById = async (req, res, next) => {
  try {
    const book = await getBook(req.params.id);
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};

export const createBookHandler = async (req, res, next) => {
  try {
    const created = await createBook(req.body);
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
};

export const updateBookHandler = async (req, res, next) => {
  try {
    const updated = await updateBook(req.params.id, req.body);
    res.status(200).json(updated);
  } catch (error) {
    next(error);
  }
};

export const deleteBookHandler = async (req, res, next) => {
  try {
    await deleteBook(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
