"""
Django REST Framework Views (ViewSets) for Library Management System

Each ViewSet provides full CRUD operations:
    - list()     -> GET    /api/<resource>/
    - create()   -> POST   /api/<resource>/
    - retrieve() -> GET    /api/<resource>/{id}/
    - update()   -> PUT    /api/<resource>/{id}/
    - destroy()  -> DELETE /api/<resource>/{id}/
"""

from rest_framework import viewsets, status
from rest_framework.response import Response
from .models import Author, Book, Member, Borrowing
from .serializers import (
    AuthorSerializer,
    BookSerializer,
    MemberSerializer,
    BorrowingSerializer,
)


class AuthorViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Author CRUD operations.

    list:       GET    /api/authors/
    create:     POST   /api/authors/
    retrieve:   GET    /api/authors/{id}/
    update:     PUT    /api/authors/{id}/
    destroy:    DELETE /api/authors/{id}/
    """
    queryset = Author.objects.all()
    serializer_class = AuthorSerializer


class BookViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Book CRUD operations.
    Uses select_related to optimize author lookups.

    list:       GET    /api/books/
    create:     POST   /api/books/
    retrieve:   GET    /api/books/{id}/
    update:     PUT    /api/books/{id}/
    destroy:    DELETE /api/books/{id}/
    """
    queryset = Book.objects.select_related('author').all()
    serializer_class = BookSerializer


class MemberViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Member CRUD operations.

    list:       GET    /api/members/
    create:     POST   /api/members/
    retrieve:   GET    /api/members/{id}/
    update:     PUT    /api/members/{id}/
    destroy:    DELETE /api/members/{id}/
    """
    queryset = Member.objects.all()
    serializer_class = MemberSerializer


class BorrowingViewSet(viewsets.ModelViewSet):
    """
    ViewSet for Borrowing CRUD operations.
    Uses select_related to optimize book/member lookups.

    list:       GET    /api/borrowings/
    create:     POST   /api/borrowings/
    retrieve:   GET    /api/borrowings/{id}/
    update:     PUT    /api/borrowings/{id}/
    destroy:    DELETE /api/borrowings/{id}/
    """
    queryset = Borrowing.objects.select_related('book', 'member').all()
    serializer_class = BorrowingSerializer

    def destroy(self, request, *args, **kwargs):
        """On delete: if borrowing is active, mark book as available."""
        instance = self.get_object()
        if not instance.return_date:
            book = instance.book
            book.available = True
            book.save()
        return super().destroy(request, *args, **kwargs)
