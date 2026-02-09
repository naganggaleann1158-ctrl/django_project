"""
Django Models for Library Management System

ERD / Relationships:
    Author  1 ---< N  Book       (Each book has one author)
    Book    1 ---< N  Borrowing  (A book can be borrowed many times)
    Member  1 ---< N  Borrowing  (Members can borrow many books)
"""

from django.db import models


class Author(models.Model):
    """
    Represents a book author.
    Fields: name, bio, created_at
    """
    name = models.CharField(max_length=200)
    bio = models.TextField(blank=True, default='')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class Book(models.Model):
    """
    Represents a book in the library.
    Each book belongs to exactly one Author (ForeignKey).
    Fields: title, isbn, author (FK), available, created_at
    """
    title = models.CharField(max_length=300)
    isbn = models.CharField(max_length=20, unique=True)
    author = models.ForeignKey(
        Author,
        on_delete=models.CASCADE,
        related_name='books'
    )
    available = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['title']

    def __str__(self):
        return self.title


class Member(models.Model):
    """
    Represents a library member who can borrow books.
    Fields: name, email, phone, membership_date, created_at
    """
    name = models.CharField(max_length=200)
    email = models.EmailField(unique=True)
    phone = models.CharField(max_length=20, blank=True, default='')
    membership_date = models.DateField(auto_now_add=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['name']

    def __str__(self):
        return self.name


class Borrowing(models.Model):
    """
    Represents a borrowing record (junction/bridge table).
    Links a Book to a Member with borrow/return dates.
    Fields: book (FK), member (FK), borrow_date, return_date, created_at
    """
    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        related_name='borrowings'
    )
    member = models.ForeignKey(
        Member,
        on_delete=models.CASCADE,
        related_name='borrowings'
    )
    borrow_date = models.DateField(auto_now_add=True)
    return_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-borrow_date']

    def __str__(self):
        status = 'Returned' if self.return_date else 'Active'
        return f"{self.member.name} -> {self.book.title} ({status})"
