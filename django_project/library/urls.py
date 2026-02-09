"""
Library app URL configuration.

Note: In this project, the router is configured in
library_project/urls.py for simplicity. This file is
included for reference if you want to keep app-level
URL configurations separate.

Usage in library_project/urls.py:
    from rest_framework.routers import DefaultRouter
    from library.views import AuthorViewSet, BookViewSet, MemberViewSet, BorrowingViewSet

    router = DefaultRouter()
    router.register(r'authors', AuthorViewSet)
    router.register(r'books', BookViewSet)
    router.register(r'members', MemberViewSet)
    router.register(r'borrowings', BorrowingViewSet)

    urlpatterns = [
        path('api/', include(router.urls)),
    ]
"""
