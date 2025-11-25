import { v4 as uuidv4 } from "uuid";
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => uuidv4(),
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    genre: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["pendiente", "leyendo", "leido"],
      default: "pendiente",
    },
    year: {
      type: String,
      trim: true,
    },
    coverUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      virtuals: true,
      transform: (_, ret) => {
        ret.id = ret._id;
        delete ret._id;
        return ret;
      },
    },
  }
);

const Book = mongoose.model("Book", bookSchema);

export default Book;
