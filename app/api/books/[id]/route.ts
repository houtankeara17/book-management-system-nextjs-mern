import { type NextRequest, NextResponse } from "next/server"
import { BookService } from "@/lib/services/bookService"
import type { UpdateBookData } from "@/lib/models/Book"

// GET /api/books/[id] - Get a specific book
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const book = await BookService.getBookById(params.id)

    if (!book) {
      return NextResponse.json({ success: false, error: "Book not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: book })
  } catch (error) {
    console.error("Error fetching book:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch book" }, { status: 500 })
  }
}

// PUT /api/books/[id] - Update a specific book
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await request.json()

    const updateData: UpdateBookData = {
      updatedAt: new Date(),
    }

    // Only include fields that are provided
    if (body.title) updateData.title = body.title
    if (body.author) updateData.author = body.author
    if (body.isbn) updateData.isbn = body.isbn
    if (body.genre) updateData.genre = body.genre
    if (body.publishedYear) updateData.publishedYear = Number.parseInt(body.publishedYear)
    if (body.description) updateData.description = body.description
    if (body.price !== undefined) updateData.price = Number.parseFloat(body.price)
    if (body.stock !== undefined) updateData.stock = Number.parseInt(body.stock)

    const book = await BookService.updateBook(params.id, updateData)

    if (!book) {
      return NextResponse.json({ success: false, error: "Book not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, data: book })
  } catch (error) {
    console.error("Error updating book:", error)
    return NextResponse.json({ success: false, error: "Failed to update book" }, { status: 500 })
  }
}

// DELETE /api/books/[id] - Delete a specific book
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const success = await BookService.deleteBook(params.id)

    if (!success) {
      return NextResponse.json({ success: false, error: "Book not found" }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: "Book deleted successfully" })
  } catch (error) {
    console.error("Error deleting book:", error)
    return NextResponse.json({ success: false, error: "Failed to delete book" }, { status: 500 })
  }
}
