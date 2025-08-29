"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Search, Plus, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookCard } from "@/components/book-card"
import { BookStats } from "@/components/book-stats"
import { BookFormDialog } from "@/components/book-form-dialog"
import type { Book } from "@/lib/models/Book"

export function BookManagement() {
  const [books, setBooks] = useState<Book[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | null>(null)

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async (query?: string) => {
    try {
      setLoading(true)
      const url = query ? `/api/books?q=${encodeURIComponent(query)}` : "/api/books"
      const response = await fetch(url)
      const data = await response.json()

      if (data.success) {
        setBooks(data.data)
        setError(null)
      } else {
        setError(data.error || "Failed to fetch books")
      }
    } catch (err) {
      setError("Failed to fetch books")
      console.error("Error fetching books:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchBooks(searchQuery)
  }

  const handleBookUpdate = () => {
    fetchBooks(searchQuery || undefined)
  }

  const handleAddBook = () => {
    setEditingBook(null)
    setDialogOpen(true)
  }

  const handleEditBook = (book: Book) => {
    setEditingBook(book)
    setDialogOpen(true)
  }

  const handleDialogSuccess = () => {
    handleBookUpdate()
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Book Management System</h1>
        </div>
        <p className="text-muted-foreground text-lg">Manage your library collection with ease</p>
      </div>

      {/* Stats Overview */}
      <BookStats books={books} />

      {/* Search and Actions */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Search & Manage Books
          </CardTitle>
          <CardDescription>Find books by title, author, genre, or ISBN</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <form onSubmit={handleSearch} className="flex-1 flex gap-2">
              <Input
                placeholder="Search books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" variant="outline">
                <Search className="h-4 w-4" />
              </Button>
            </form>
            <Button className="sm:w-auto" onClick={handleAddBook}>
              <Plus className="h-4 w-4 mr-2" />
              Add New Book
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Books Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-foreground">
            {searchQuery ? `Search Results (${books.length})` : `All Books (${books.length})`}
          </h2>
          {searchQuery && (
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                fetchBooks()
              }}
            >
              Clear Search
            </Button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                    <div className="h-20 bg-muted rounded"></div>
                    <div className="flex gap-2">
                      <div className="h-8 bg-muted rounded w-16"></div>
                      <div className="h-8 bg-muted rounded w-16"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : error ? (
          <Card className="border-destructive">
            <CardContent className="p-6 text-center">
              <p className="text-destructive mb-4">{error}</p>
              <Button onClick={() => fetchBooks()} variant="outline">
                Try Again
              </Button>
            </CardContent>
          </Card>
        ) : books.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">{searchQuery ? "No books found" : "No books yet"}</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery
                  ? "Try adjusting your search terms"
                  : "Get started by adding your first book to the collection"}
              </p>
              <Button onClick={handleAddBook}>
                <Plus className="h-4 w-4 mr-2" />
                Add First Book
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard key={book._id?.toString()} book={book} onUpdate={handleBookUpdate} onEdit={handleEditBook} />
            ))}
          </div>
        )}
      </div>

      <BookFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        book={editingBook}
        onSuccess={handleDialogSuccess}
      />
    </div>
  )
}
