"""
URL configuration for library_project.

The DRF router automatically generates URL patterns for:
    /api/authors/          -> AuthorViewSet (list, create)
    /api/authors/{id}/     -> AuthorViewSet (retrieve, update, destroy)
    /api/books/            -> BookViewSet (list, create)
    /api/books/{id}/       -> BookViewSet (retrieve, update, destroy)
    /api/members/          -> MemberViewSet (list, create)
    /api/members/{id}/     -> MemberViewSet (retrieve, update, destroy)
    /api/borrowings/       -> BorrowingViewSet (list, create)
    /api/borrowings/{id}/  -> BorrowingViewSet (retrieve, update, destroy)
"""

from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from library.views import AuthorViewSet, BookViewSet, MemberViewSet, BorrowingViewSet

router = DefaultRouter()
router.register(r'authors', AuthorViewSet)
router.register(r'books', BookViewSet)
router.register(r'members', MemberViewSet)
router.register(r'borrowings', BorrowingViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]
