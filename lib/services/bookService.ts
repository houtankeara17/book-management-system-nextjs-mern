import { ObjectId } from "mongodb"
import { getDatabase } from "../mongodb"
import type { Book, CreateBookData, UpdateBookData } from "../models/Book"

const COLLECTION_NAME = "books"

export class BookService {
  static async getAllBooks(): Promise<Book[]> {
    const db = await getDatabase()
    const books = await db.collection<Book>(COLLECTION_NAME).find({}).sort({ createdAt: -1 }).toArray()
    return books
  }

  static async getBookById(id: string): Promise<Book | null> {
    const db = await getDatabase()
    const book = await db.collection<Book>(COLLECTION_NAME).findOne({ _id: new ObjectId(id) })
    return book
  }

  static async createBook(bookData: CreateBookData): Promise<Book> {
    const db = await getDatabase()
    const now = new Date()
    const book: Omit<Book, "_id"> = {
      ...bookData,
      createdAt: now,
      updatedAt: now,
    }

    const result = await db.collection<Book>(COLLECTION_NAME).insertOne(book as Book)
    const createdBook = await this.getBookById(result.insertedId.toString())

    if (!createdBook) {
      throw new Error("Failed to create book")
    }

    return createdBook
  }

  static async updateBook(id: string, updateData: UpdateBookData): Promise<Book | null> {
    const db = await getDatabase()
    const updatedData = {
      ...updateData,
      updatedAt: new Date(),
    }

    await db.collection<Book>(COLLECTION_NAME).updateOne({ _id: new ObjectId(id) }, { $set: updatedData })

    return this.getBookById(id)
  }

  static async deleteBook(id: string): Promise<boolean> {
    const db = await getDatabase()
    const result = await db.collection<Book>(COLLECTION_NAME).deleteOne({ _id: new ObjectId(id) })

    return result.deletedCount === 1
  }

  static async searchBooks(query: string): Promise<Book[]> {
    const db = await getDatabase()
    const books = await db
      .collection<Book>(COLLECTION_NAME)
      .find({
        $or: [
          { title: { $regex: query, $options: "i" } },
          { author: { $regex: query, $options: "i" } },
          { genre: { $regex: query, $options: "i" } },
          { isbn: { $regex: query, $options: "i" } },
        ],
      })
      .sort({ createdAt: -1 })
      .toArray()
    return books
  }
}
