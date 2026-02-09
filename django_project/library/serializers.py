"""
Django REST Framework Serializers for Library Management System

Serializers handle:
    - Validation of incoming data
    - Serialization of model instances to JSON
    - Nested representation of related objects (read-only)
"""

from rest_framework import serializers
from .models import Author, Book, Member, Borrowing


class AuthorSerializer(serializers.ModelSerializer):
    """
    Serializer for Author model.
    Includes a read-only count of books by this author.
    """
    book_count = serializers.SerializerMethodField()

    class Meta:
        model = Author
        fields = ['id', 'name', 'bio', 'book_count', 'created_at']
        read_only_fields = ['id', 'created_at']

    def get_book_count(self, obj):
        return obj.books.count()


class BookSerializer(serializers.ModelSerializer):
    """
    Serializer for Book model.
    - On read: includes author_name (nested representation)
    - On write: accepts author_id (PrimaryKeyRelatedField)
    """
    author_name = serializers.CharField(source='author.name', read_only=True)

    class Meta:
        model = Book
        fields = ['id', 'title', 'isbn', 'author', 'author_name', 'available', 'created_at']
        read_only_fields = ['id', 'created_at']


class MemberSerializer(serializers.ModelSerializer):
    """
    Serializer for Member model.
    Includes a read-only count of active borrowings.
    """
    active_borrowings = serializers.SerializerMethodField()

    class Meta:
        model = Member
        fields = ['id', 'name', 'email', 'phone', 'membership_date', 'active_borrowings', 'created_at']
        read_only_fields = ['id', 'membership_date', 'created_at']

    def get_active_borrowings(self, obj):
        return obj.borrowings.filter(return_date__isnull=True).count()


class BorrowingSerializer(serializers.ModelSerializer):
    """
    Serializer for Borrowing model.
    - On read: includes book_title and member_name (nested)
    - On write: accepts book and member as PKs
    - Custom create() marks the book as unavailable
    - Custom update() marks the book as available when returned
    """
    book_title = serializers.CharField(source='book.title', read_only=True)
    member_name = serializers.CharField(source='member.name', read_only=True)

    class Meta:
        model = Borrowing
        fields = [
            'id', 'book', 'member', 'book_title', 'member_name',
            'borrow_date', 'return_date', 'created_at'
        ]
        read_only_fields = ['id', 'borrow_date', 'created_at']

    def create(self, validated_data):
        """On borrow: mark the book as unavailable."""
        borrowing = super().create(validated_data)
        book = borrowing.book
        book.available = False
        book.save()
        return borrowing

    def update(self, instance, validated_data):
        """On return: mark the book as available again."""
        borrowing = super().update(instance, validated_data)
        if borrowing.return_date and not instance.return_date:
            book = borrowing.book
            book.available = True
            book.save()
        return borrowing
