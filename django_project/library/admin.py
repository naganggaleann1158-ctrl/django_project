"""
Django Admin registration for Library models.
Provides a web-based admin interface at /admin/.
"""

from django.contrib import admin
from .models import Author, Book, Member, Borrowing


@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'created_at')
    search_fields = ('name',)


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = ('id', 'title', 'isbn', 'author', 'available', 'created_at')
    list_filter = ('available', 'author')
    search_fields = ('title', 'isbn')


@admin.register(Member)
class MemberAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'phone', 'membership_date')
    search_fields = ('name', 'email')


@admin.register(Borrowing)
class BorrowingAdmin(admin.ModelAdmin):
    list_display = ('id', 'book', 'member', 'borrow_date', 'return_date')
    list_filter = ('return_date',)
    search_fields = ('book__title', 'member__name')
