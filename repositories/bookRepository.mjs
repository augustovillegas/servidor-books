import Book from "../models/bookModel.mjs";

export const findAll = () => Book.find();

export const findById = (id) => Book.findById(id);

export const create = (data) => Book.create(data);

export const update = (id, data) =>
  Book.findByIdAndUpdate(id, data, { new: true, runValidators: true });

export const remove = (id) => Book.findByIdAndDelete(id);
