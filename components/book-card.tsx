"use client"

import { useState } from "react"
import { MoreHorizontal, Edit, Trash2, Eye, DollarSign, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"
import type { Book } from "@/lib/models/Book"

interface BookCardProps {
  book: Book
  onUpdate: () => void
  onEdit: (book: Book) => void
}

export function BookCard({ book, onUpdate, onEdit }: BookCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const { toast } = useToast()

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this book?")) return

    try {
      setIsDeleting(true)
      const response = await fetch(`/api/books/${book._id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast({
          title: "Book Deleted",
          description: `"${book.title}" has been removed from your collection.`,
        })
        onUpdate()
      } else {
        toast({
          variant: "destructive",
          title: "Failed to Delete Book",
          description: "An error occurred while deleting the book. Please try again.",
        })
      }
    } catch (error) {
      console.error("Error deleting book:", error)
      toast({
        variant: "destructive",
        title: "Network Error",
        description: "Unable to connect to the server. Please check your connection and try again.",
      })
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 border-border hover:border-accent/50">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-lg font-semibold text-balance leading-tight mb-1">{book.title}</CardTitle>
            <CardDescription className="text-sm font-medium text-muted-foreground">by {book.author}</CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Eye className="h-4 w-4 mr-2" />
                View Details
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onEdit(book)}>
                <Edit className="h-4 w-4 mr-2" />
                Edit Book
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleDelete}
                disabled={isDeleting}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                {isDeleting ? "Deleting..." : "Delete Book"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="text-xs">
            {book.genre}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {book.publishedYear}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{book.description}</p>

        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">${book.price}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span className={`font-medium ${book.stock > 0 ? "text-foreground" : "text-destructive"}`}>
              {book.stock} in stock
            </span>
          </div>
        </div>

        <div className="text-xs text-muted-foreground">ISBN: {book.isbn}</div>
      </CardContent>
    </Card>
  )
}
