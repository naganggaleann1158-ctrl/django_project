"use client";

import { useState } from "react";
import { useBooks, useAuthors } from "@/lib/api-hooks";
import type { BookWithAuthor, Author } from "@/lib/models";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, BookOpen } from "lucide-react";

export function BooksPanel() {
  const { data: books, mutate, isLoading } = useBooks();
  const { data: authors } = useAuthors();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<BookWithAuthor | null>(null);
  const [title, setTitle] = useState("");
  const [isbn, setIsbn] = useState("");
  const [authorId, setAuthorId] = useState("");

  function openCreate() {
    setEditingBook(null);
    setTitle("");
    setIsbn("");
    setAuthorId("");
    setDialogOpen(true);
  }

  function openEdit(book: BookWithAuthor) {
    setEditingBook(book);
    setTitle(book.title);
    setIsbn(book.isbn);
    setAuthorId(String(book.author_id));
    setDialogOpen(true);
  }

  async function handleSubmit() {
    if (editingBook) {
      await fetch(`/api/books/${editingBook.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, isbn, author_id: Number(authorId) }),
      });
    } else {
      await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          isbn,
          author_id: Number(authorId),
          available: true,
        }),
      });
    }
    setDialogOpen(false);
    mutate();
  }

  async function handleDelete(id: number) {
    await fetch(`/api/books/${id}`, { method: "DELETE" });
    mutate();
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Books</h2>
          <p className="text-sm text-muted-foreground">
            Manage books in the library catalog
          </p>
        </div>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Book
        </Button>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="hidden sm:table-cell">Author</TableHead>
              <TableHead className="hidden md:table-cell">ISBN</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-32 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {books && books.length > 0 ? (
              books.map((book: BookWithAuthor) => (
                <TableRow key={book.id}>
                  <TableCell className="font-mono text-muted-foreground">
                    {book.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
                        <BookOpen className="h-4 w-4 text-accent" />
                      </div>
                      <span className="font-medium text-foreground">{book.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {book.author_name}
                  </TableCell>
                  <TableCell className="hidden font-mono text-xs text-muted-foreground md:table-cell">
                    {book.isbn}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={book.available ? "default" : "secondary"}
                      className={
                        book.available
                          ? "bg-accent text-accent-foreground"
                          : "bg-destructive/10 text-destructive"
                      }
                    >
                      {book.available ? "Available" : "Borrowed"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEdit(book)}
                        aria-label={`Edit ${book.title}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(book.id)}
                        className="text-destructive hover:text-destructive"
                        aria-label={`Delete ${book.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={6} className="py-8 text-center text-muted-foreground">
                  No books found. Add one to get started.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingBook ? "Edit Book" : "Add New Book"}
            </DialogTitle>
            <DialogDescription>
              {editingBook
                ? "Update the book details below."
                : "Fill in the details to add a new book."}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="book-title">Title</Label>
              <Input
                id="book-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Book title"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="book-isbn">ISBN</Label>
              <Input
                id="book-isbn"
                value={isbn}
                onChange={(e) => setIsbn(e.target.value)}
                placeholder="978-0000000000"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="book-author">Author</Label>
              <Select value={authorId} onValueChange={setAuthorId}>
                <SelectTrigger id="book-author">
                  <SelectValue placeholder="Select an author" />
                </SelectTrigger>
                <SelectContent>
                  {authors?.map((author: Author) => (
                    <SelectItem key={author.id} value={String(author.id)}>
                      {author.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!title.trim() || !isbn.trim() || !authorId}
            >
              {editingBook ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
