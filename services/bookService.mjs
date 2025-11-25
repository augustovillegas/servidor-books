import {
  create,
  findAll,
  findById,
  remove,
  update,
} from "../repositories/bookRepository.mjs";

const requiredFields = ["title", "author", "genre", "status"];

const validatePayload = (payload) => {
  const missing = requiredFields.filter((field) => !payload?.[field]);
  if (missing.length) {
    const error = new Error(`Missing fields: ${missing.join(", ")}`);
    error.statusCode = 400;
    throw error;
  }
};

export const listBooks = async () => findAll();

export const getBook = async (id) => {
  const book = await findById(id);
  if (!book) {
    const error = new Error("Book not found");
    error.statusCode = 404;
    throw error;
  }
  return book;
};

export const createBook = async (payload) => {
  validatePayload(payload);
  return create(payload);
};

export const updateBook = async (id, payload) => {
  validatePayload(payload);
  const updated = await update(id, payload);
  if (!updated) {
    const error = new Error("Book not found");
    error.statusCode = 404;
    throw error;
  }
  return updated;
};

export const deleteBook = async (id) => {
  const deleted = await remove(id);
  if (!deleted) {
    const error = new Error("Book not found");
    error.statusCode = 404;
    throw error;
  }
  return deleted;
};
