"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FileCode, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeFile {
  name: string;
  path: string;
  language: string;
  description: string;
  code: string;
}

const djangoFiles: CodeFile[] = [
  {
    name: "models.py",
    path: "library/models.py",
    language: "python",
    description: "Django ORM Models - Author, Book, Member, Borrowing",
    code: `from django.db import models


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
    Borrowing record linking Book to Member.
    """
    book = models.ForeignKey(
        Book, on_delete=models.CASCADE,
        related_name='borrowings'
    )
    member = models.ForeignKey(
        Member, on_delete=models.CASCADE,
        related_name='borrowings'
    )
    borrow_date = models.DateField(auto_now_add=True)
    return_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-borrow_date']

    def __str__(self):
        status = 'Returned' if self.return_date else 'Active'
        return f"{self.member.name} -> {self.book.title} ({status})"`,
  },
  {
    name: "serializers.py",
    path: "library/serializers.py",
    language: "python",
    description: "DRF Serializers with nested representations",
    code: `from rest_framework import serializers
from .models import Author, Book, Member, Borrowing


class AuthorSerializer(serializers.ModelSerializer):
    book_count = serializers.SerializerMethodField()

    class Meta:
        model = Author
        fields = ['id', 'name', 'bio', 'book_count', 'created_at']
        read_only_fields = ['id', 'created_at']

    def get_book_count(self, obj):
        return obj.books.count()


class BookSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(
        source='author.name', read_only=True
    )

    class Meta:
        model = Book
        fields = [
            'id', 'title', 'isbn', 'author',
            'author_name', 'available', 'created_at'
        ]
        read_only_fields = ['id', 'created_at']


class MemberSerializer(serializers.ModelSerializer):
    active_borrowings = serializers.SerializerMethodField()

    class Meta:
        model = Member
        fields = [
            'id', 'name', 'email', 'phone',
            'membership_date', 'active_borrowings', 'created_at'
        ]
        read_only_fields = ['id', 'membership_date', 'created_at']

    def get_active_borrowings(self, obj):
        return obj.borrowings.filter(return_date__isnull=True).count()


class BorrowingSerializer(serializers.ModelSerializer):
    book_title = serializers.CharField(
        source='book.title', read_only=True
    )
    member_name = serializers.CharField(
        source='member.name', read_only=True
    )

    class Meta:
        model = Borrowing
        fields = [
            'id', 'book', 'member', 'book_title',
            'member_name', 'borrow_date', 'return_date', 'created_at'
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
        return borrowing`,
  },
  {
    name: "views.py",
    path: "library/views.py",
    language: "python",
    description: "DRF ModelViewSets with full CRUD",
    code: `from rest_framework import viewsets
from .models import Author, Book, Member, Borrowing
from .serializers import (
    AuthorSerializer,
    BookSerializer,
    MemberSerializer,
    BorrowingSerializer,
)


class AuthorViewSet(viewsets.ModelViewSet):
    """
    CRUD for Authors.
    list:     GET    /api/authors/
    create:   POST   /api/authors/
    retrieve: GET    /api/authors/{id}/
    update:   PUT    /api/authors/{id}/
    destroy:  DELETE /api/authors/{id}/
    """
    queryset = Author.objects.all()
    serializer_class = AuthorSerializer


class BookViewSet(viewsets.ModelViewSet):
    """
    CRUD for Books.
    Uses select_related to optimize author lookups.
    """
    queryset = Book.objects.select_related('author').all()
    serializer_class = BookSerializer


class MemberViewSet(viewsets.ModelViewSet):
    """
    CRUD for Members.
    """
    queryset = Member.objects.all()
    serializer_class = MemberSerializer


class BorrowingViewSet(viewsets.ModelViewSet):
    """
    CRUD for Borrowings.
    Custom destroy marks book as available if active.
    """
    queryset = Borrowing.objects.select_related(
        'book', 'member'
    ).all()
    serializer_class = BorrowingSerializer

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        if not instance.return_date:
            book = instance.book
            book.available = True
            book.save()
        return super().destroy(request, *args, **kwargs)`,
  },
  {
    name: "urls.py",
    path: "library_project/urls.py",
    language: "python",
    description: "DRF Router URL configuration",
    code: `from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from library.views import (
    AuthorViewSet,
    BookViewSet,
    MemberViewSet,
    BorrowingViewSet,
)

router = DefaultRouter()
router.register(r'authors', AuthorViewSet)
router.register(r'books', BookViewSet)
router.register(r'members', MemberViewSet)
router.register(r'borrowings', BorrowingViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]`,
  },
  {
    name: "admin.py",
    path: "library/admin.py",
    language: "python",
    description: "Django Admin registration for all models",
    code: `from django.contrib import admin
from .models import Author, Book, Member, Borrowing


@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'created_at')
    search_fields = ('name',)


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = (
        'id', 'title', 'isbn', 'author',
        'available', 'created_at'
    )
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
    search_fields = ('book__title', 'member__name')`,
  },
  {
    name: "settings.py",
    path: "library_project/settings.py",
    language: "python",
    description: "Django project settings with DRF configuration",
    code: `INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    # Third-party
    'rest_framework',
    # Local
    'library',
]

# Django REST Framework configuration
REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ],
    'DEFAULT_PAGINATION_CLASS': (
        'rest_framework.pagination.PageNumberPagination'
    ),
    'PAGE_SIZE': 20,
}

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}`,
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleCopy}
      className="h-7 w-7 text-muted-foreground hover:text-foreground"
      aria-label="Copy code"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-accent" />
      ) : (
        <Copy className="h-3.5 w-3.5" />
      )}
    </Button>
  );
}

export function DjangoCodeViewer() {
  const [activeFile, setActiveFile] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">
          Django REST Framework Code
        </h2>
        <p className="text-sm text-muted-foreground">
          Complete Python source code for the Library Management System
        </p>
      </div>

      <div className="flex flex-col gap-4 lg:flex-row">
        {/* File Navigator */}
        <div className="flex flex-row gap-2 overflow-x-auto lg:w-56 lg:flex-col lg:overflow-visible">
          {djangoFiles.map((file, index) => (
            <button
              key={file.name}
              type="button"
              onClick={() => setActiveFile(index)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm transition-colors whitespace-nowrap ${
                activeFile === index
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground hover:bg-muted border"
              }`}
            >
              <FileCode className="h-4 w-4 shrink-0" />
              <span className="font-medium">{file.name}</span>
            </button>
          ))}
        </div>

        {/* Code Display */}
        <Card className="flex-1 overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <CardTitle className="text-base">
                  {djangoFiles[activeFile].name}
                </CardTitle>
                <Badge variant="secondary" className="font-mono text-xs">
                  {djangoFiles[activeFile].language}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {djangoFiles[activeFile].path} &mdash;{" "}
                {djangoFiles[activeFile].description}
              </p>
            </div>
            <CopyButton text={djangoFiles[activeFile].code} />
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[480px]">
              <pre className="overflow-x-auto bg-secondary/30 p-4 text-sm leading-relaxed">
                <code className="font-mono text-foreground">
                  {djangoFiles[activeFile].code.split("\n").map((line, i) => (
                    <span key={i} className="flex">
                      <span className="mr-4 inline-block w-8 text-right text-muted-foreground/50 select-none">
                        {i + 1}
                      </span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlightPython(line),
                        }}
                      />
                    </span>
                  ))}
                </code>
              </pre>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

/**
 * Basic Python syntax highlighting using regex replacements.
 * Handles keywords, strings, comments, decorators, and class/function names.
 */
function highlightPython(line: string): string {
  // Escape HTML first
  let html = line
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Comments (must be first to avoid conflicts)
  html = html.replace(
    /(#.*)$/,
    '<span style="color: hsl(215, 10%, 55%); font-style: italic;">$1</span>'
  );

  // Triple-quoted strings / docstrings
  html = html.replace(
    /(&quot;&quot;&quot;|""")(.*?)(\1)/g,
    '<span style="color: hsl(170, 55%, 38%);">$1$2$3</span>'
  );

  // Double-quoted strings
  html = html.replace(
    /(&apos;[^&]*?&apos;|'[^']*?')/g,
    '<span style="color: hsl(170, 55%, 38%);">$1</span>'
  );

  // Decorators
  html = html.replace(
    /(@\w+(\.\w+)*(\([^)]*\))?)/g,
    '<span style="color: hsl(40, 80%, 45%);">$1</span>'
  );

  // Keywords
  const keywords = [
    "from",
    "import",
    "class",
    "def",
    "return",
    "if",
    "else",
    "and",
    "or",
    "not",
    "True",
    "False",
    "None",
    "self",
    "super",
  ];
  for (const kw of keywords) {
    html = html.replace(
      new RegExp(`\\b(${kw})\\b`, "g"),
      `<span style="color: hsl(215, 70%, 50%); font-weight: 600;">$1</span>`
    );
  }

  return html;
}
