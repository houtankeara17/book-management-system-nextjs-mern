import type { ObjectId } from "mongodb"

export interface Book {
  _id?: ObjectId
  title: string
  author: string
  isbn: string
  genre: string
  publishedYear: number
  description: string
  price: number
  stock: number
  createdAt: Date
  updatedAt: Date
}

export interface CreateBookData {
  title: string
  author: string
  isbn: string
  genre: string
  publishedYear: number
  description: string
  price: number
  stock: number
}

export interface UpdateBookData extends Partial<CreateBookData> {
  updatedAt: Date
}
