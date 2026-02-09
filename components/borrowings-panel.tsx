"use client";

import { useState } from "react";
import { useBorrowings, useBooks, useMembers } from "@/lib/api-hooks";
import type { BorrowingWithDetails, BookWithAuthor, Member } from "@/lib/models";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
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
import { Plus, Trash2, RotateCcw, ArrowRightLeft } from "lucide-react";

export function BorrowingsPanel() {
  const { data: borrowings, mutate, isLoading } = useBorrowings();
  const { data: books, mutate: mutateBooks } = useBooks();
  const { data: members } = useMembers();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [bookId, setBookId] = useState("");
  const [memberId, setMemberId] = useState("");

  const availableBooks = books?.filter((b: BookWithAuthor) => b.available) || [];

  function openCreate() {
    setBookId("");
    setMemberId("");
    setDialogOpen(true);
  }

  async function handleSubmit() {
    await fetch("/api/borrowings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        book_id: Number(bookId),
        member_id: Number(memberId),
      }),
    });
    setDialogOpen(false);
    mutate();
    mutateBooks();
  }

  async function handleReturn(id: number) {
    await fetch(`/api/borrowings/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        return_date: new Date().toISOString().split("T")[0],
      }),
    });
    mutate();
    mutateBooks();
  }

  async function handleDelete(id: number) {
    await fetch(`/api/borrowings/${id}`, { method: "DELETE" });
    mutate();
    mutateBooks();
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
          <h2 className="text-xl font-semibold text-foreground">Borrowings</h2>
          <p className="text-sm text-muted-foreground">
            Track book loans and returns
          </p>
        </div>
        <Button onClick={openCreate} className="gap-2">
          <Plus className="h-4 w-4" />
          New Borrowing
        </Button>
      </div>

      <div className="rounded-lg border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12">ID</TableHead>
              <TableHead>Book</TableHead>
              <TableHead>Member</TableHead>
              <TableHead className="hidden sm:table-cell">Borrowed</TableHead>
              <TableHead className="hidden md:table-cell">Returned</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-36 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {borrowings && borrowings.length > 0 ? (
              borrowings.map((borrowing: BorrowingWithDetails) => (
                <TableRow key={borrowing.id}>
                  <TableCell className="font-mono text-muted-foreground">
                    {borrowing.id}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10">
                        <ArrowRightLeft className="h-4 w-4 text-accent" />
                      </div>
                      <span className="font-medium text-foreground">
                        {borrowing.book_title}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {borrowing.member_name}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {borrowing.borrow_date}
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground md:table-cell">
                    {borrowing.return_date || "---"}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={borrowing.return_date ? "secondary" : "default"}
                      className={
                        borrowing.return_date
                          ? ""
                          : "bg-amber-500/10 text-amber-700 border-amber-200"
                      }
                    >
                      {borrowing.return_date ? "Returned" : "Active"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      {!borrowing.return_date && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleReturn(borrowing.id)}
                          className="text-accent hover:text-accent"
                          aria-label="Mark as returned"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(borrowing.id)}
                        className="text-destructive hover:text-destructive"
                        aria-label="Delete borrowing"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                  No borrowings found. Create one to get started.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Borrowing</DialogTitle>
            <DialogDescription>
              Select a book and a member to create a new borrowing record.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="borrow-book">Book (Available Only)</Label>
              <Select value={bookId} onValueChange={setBookId}>
                <SelectTrigger id="borrow-book">
                  <SelectValue placeholder="Select a book" />
                </SelectTrigger>
                <SelectContent>
                  {availableBooks.map((book: BookWithAuthor) => (
                    <SelectItem key={book.id} value={String(book.id)}>
                      {book.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="borrow-member">Member</Label>
              <Select value={memberId} onValueChange={setMemberId}>
                <SelectTrigger id="borrow-member">
                  <SelectValue placeholder="Select a member" />
                </SelectTrigger>
                <SelectContent>
                  {members?.map((member: Member) => (
                    <SelectItem key={member.id} value={String(member.id)}>
                      {member.name}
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
            <Button onClick={handleSubmit} disabled={!bookId || !memberId}>
              Create Borrowing
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
