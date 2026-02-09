// ============================================================
// Django-Style Models for Library Management System
// Mirrors Django ORM model definitions:
//   - Author (name, bio)
//   - Book (title, isbn, author FK, available)
//   - Member (name, email, phone, membership_date)
//   - Borrowing (book FK, member FK, borrow_date, return_date)
// ============================================================

export interface Author {
  id: number;
  name: string;
  bio: string;
  created_at: string;
}

export interface Book {
  id: number;
  title: string;
  isbn: string;
  author_id: number;
  available: boolean;
  created_at: string;
}

export interface Member {
  id: number;
  name: string;
  email: string;
  phone: string;
  membership_date: string;
  created_at: string;
}

export interface Borrowing {
  id: number;
  book_id: number;
  member_id: number;
  borrow_date: string;
  return_date: string | null;
  created_at: string;
}

// Serialized versions with related data (like DRF nested serializers)
export interface BookWithAuthor extends Book {
  author_name: string;
}

export interface BorrowingWithDetails extends Borrowing {
  book_title: string;
  member_name: string;
}
