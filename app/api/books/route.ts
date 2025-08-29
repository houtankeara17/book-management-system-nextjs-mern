import { type NextRequest, NextResponse } from "next/server"
import { BookService } from "@/lib/services/bookService"
import type { CreateBookData } from "@/lib/models/Book"

// GET /api/books - Get all books or search books
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q")

    let books
    if (query) {
      books = await BookService.searchBooks(query)
    } else {
      books = await BookService.getAllBooks()
    }

    return NextResponse.json({ success: true, data: books })
  } catch (error) {
    console.error("Error fetching books:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch books" }, { status: 500 })
  }
}

// POST /api/books - Create a new book
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const requiredFields = ["title", "author", "isbn", "genre", "publishedYear", "description", "price", "stock"]
    for (const field of requiredFields) {
      if (!body[field] && body[field] !== 0) {
        return NextResponse.json({ success: false, error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    const bookData: CreateBookData = {
      title: body.title,
      author: body.author,
      isbn: body.isbn,
      genre: body.genre,
      publishedYear: Number.parseInt(body.publishedYear),
      description: body.description,
      price: Number.parseFloat(body.price),
      stock: Number.parseInt(body.stock),
    }

    const book = await BookService.createBook(bookData)

    return NextResponse.json({ success: true, data: book }, { status: 201 })
  } catch (error) {
    console.error("Error creating book:", error)
    return NextResponse.json({ success: false, error: "Failed to create book" }, { status: 500 })
  }
}
