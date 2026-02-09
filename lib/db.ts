// ============================================================
// In-Memory Data Store (simulates Django ORM database)
// This acts as our "database" with auto-incrementing IDs
// and pre-seeded sample data for demonstration.
// ============================================================

import type { Author, Book, Member, Borrowing } from "./models";

// Auto-increment counters (like Django's AutoField pk)
let authorIdCounter = 4;
let bookIdCounter = 5;
let memberIdCounter = 4;
let borrowingIdCounter = 3;

// ---- Seed Data ----

const authors: Author[] = [
  { id: 1, name: "George Orwell", bio: "English novelist, essayist, and critic, famous for Animal Farm and 1984.", created_at: "2025-01-15T10:00:00Z" },
  { id: 2, name: "Jane Austen", bio: "English novelist known for Pride and Prejudice and Sense and Sensibility.", created_at: "2025-01-15T10:00:00Z" },
  { id: 3, name: "Harper Lee", bio: "American novelist widely known for To Kill a Mockingbird.", created_at: "2025-01-15T10:00:00Z" },
];

const books: Book[] = [
  { id: 1, title: "1984", isbn: "978-0451524935", author_id: 1, available: true, created_at: "2025-01-15T10:00:00Z" },
  { id: 2, title: "Animal Farm", isbn: "978-0451526342", author_id: 1, available: false, created_at: "2025-01-15T10:00:00Z" },
  { id: 3, title: "Pride and Prejudice", isbn: "978-0141439518", author_id: 2, available: true, created_at: "2025-01-15T10:00:00Z" },
  { id: 4, title: "To Kill a Mockingbird", isbn: "978-0061120084", author_id: 3, available: true, created_at: "2025-01-15T10:00:00Z" },
];

const members: Member[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", phone: "555-0101", membership_date: "2025-01-01", created_at: "2025-01-15T10:00:00Z" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", phone: "555-0102", membership_date: "2025-02-15", created_at: "2025-01-15T10:00:00Z" },
  { id: 3, name: "Carol Williams", email: "carol@example.com", phone: "555-0103", membership_date: "2025-03-10", created_at: "2025-01-15T10:00:00Z" },
];

const borrowings: Borrowing[] = [
  { id: 1, book_id: 2, member_id: 1, borrow_date: "2025-06-01", return_date: null, created_at: "2025-06-01T10:00:00Z" },
  { id: 2, book_id: 1, member_id: 2, borrow_date: "2025-05-15", return_date: "2025-05-30", created_at: "2025-05-15T10:00:00Z" },
];

// ============================================================
// CRUD Operations (mimics Django ORM queryset methods)
// ============================================================

// ---- Authors ----
export const authorDB = {
  list: () => [...authors],
  retrieve: (id: number) => authors.find((a) => a.id === id) || null,
  create: (data: Omit<Author, "id" | "created_at">) => {
    const author: Author = {
      ...data,
      id: authorIdCounter++,
      created_at: new Date().toISOString(),
    };
    authors.push(author);
    return author;
  },
  update: (id: number, data: Partial<Omit<Author, "id" | "created_at">>) => {
    const idx = authors.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    authors[idx] = { ...authors[idx], ...data };
    return authors[idx];
  },
  destroy: (id: number) => {
    const idx = authors.findIndex((a) => a.id === id);
    if (idx === -1) return false;
    authors.splice(idx, 1);
    return true;
  },
};

// ---- Books ----
export const bookDB = {
  list: () => [...books],
  retrieve: (id: number) => books.find((b) => b.id === id) || null,
  create: (data: Omit<Book, "id" | "created_at">) => {
    const book: Book = {
      ...data,
      id: bookIdCounter++,
      created_at: new Date().toISOString(),
    };
    books.push(book);
    return book;
  },
  update: (id: number, data: Partial<Omit<Book, "id" | "created_at">>) => {
    const idx = books.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    books[idx] = { ...books[idx], ...data };
    return books[idx];
  },
  destroy: (id: number) => {
    const idx = books.findIndex((b) => b.id === id);
    if (idx === -1) return false;
    books.splice(idx, 1);
    return true;
  },
};

// ---- Members ----
export const memberDB = {
  list: () => [...members],
  retrieve: (id: number) => members.find((m) => m.id === id) || null,
  create: (data: Omit<Member, "id" | "created_at">) => {
    const member: Member = {
      ...data,
      id: memberIdCounter++,
      created_at: new Date().toISOString(),
    };
    members.push(member);
    return member;
  },
  update: (id: number, data: Partial<Omit<Member, "id" | "created_at">>) => {
    const idx = members.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    members[idx] = { ...members[idx], ...data };
    return members[idx];
  },
  destroy: (id: number) => {
    const idx = members.findIndex((m) => m.id === id);
    if (idx === -1) return false;
    members.splice(idx, 1);
    return true;
  },
};

// ---- Borrowings ----
export const borrowingDB = {
  list: () => [...borrowings],
  retrieve: (id: number) => borrowings.find((b) => b.id === id) || null,
  create: (data: Omit<Borrowing, "id" | "created_at">) => {
    const borrowing: Borrowing = {
      ...data,
      id: borrowingIdCounter++,
      created_at: new Date().toISOString(),
    };
    borrowings.push(borrowing);
    // Mark book as unavailable
    const bookIdx = books.findIndex((b) => b.id === data.book_id);
    if (bookIdx !== -1) books[bookIdx].available = false;
    return borrowing;
  },
  update: (id: number, data: Partial<Omit<Borrowing, "id" | "created_at">>) => {
    const idx = borrowings.findIndex((b) => b.id === id);
    if (idx === -1) return null;
    borrowings[idx] = { ...borrowings[idx], ...data };
    // If return_date is set, mark book as available again
    if (data.return_date) {
      const bookIdx = books.findIndex((b) => b.id === borrowings[idx].book_id);
      if (bookIdx !== -1) books[bookIdx].available = true;
    }
    return borrowings[idx];
  },
  destroy: (id: number) => {
    const idx = borrowings.findIndex((b) => b.id === id);
    if (idx === -1) return false;
    // Mark book as available again if it was borrowed
    const borrowing = borrowings[idx];
    if (!borrowing.return_date) {
      const bookIdx = books.findIndex((b) => b.id === borrowing.book_id);
      if (bookIdx !== -1) books[bookIdx].available = true;
    }
    borrowings.splice(idx, 1);
    return true;
  },
};
