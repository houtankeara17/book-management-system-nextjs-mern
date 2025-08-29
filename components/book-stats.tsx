"use client"

import { BookOpen, TrendingUp, DollarSign, Package } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Book } from "@/lib/models/Book"

interface BookStatsProps {
  books: Book[]
}

export function BookStats({ books }: BookStatsProps) {
  const totalBooks = books.length
  const totalValue = books.reduce((sum, book) => sum + book.price * book.stock, 0)
  const totalStock = books.reduce((sum, book) => sum + book.stock, 0)
  const outOfStock = books.filter((book) => book.stock === 0).length
  const genres = new Set(books.map((book) => book.genre)).size
  const averagePrice = totalBooks > 0 ? totalValue / totalStock : 0

  const stats = [
    {
      title: "Total Books",
      value: totalBooks.toLocaleString(),
      description: `${genres} unique genres`,
      icon: BookOpen,
      color: "text-primary",
    },
    {
      title: "Total Stock",
      value: totalStock.toLocaleString(),
      description: `${outOfStock} out of stock`,
      icon: Package,
      color: "text-accent",
    },
    {
      title: "Collection Value",
      value: `$${totalValue.toLocaleString()}`,
      description: `Avg. $${averagePrice.toFixed(2)} per book`,
      icon: DollarSign,
      color: "text-chart-1",
    },
    {
      title: "Recent Activity",
      value: "12",
      description: "Books added this month",
      icon: TrendingUp,
      color: "text-chart-2",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
