"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AuthorsPanel } from "@/components/authors-panel";
import { BooksPanel } from "@/components/books-panel";
import { MembersPanel } from "@/components/members-panel";
import { BorrowingsPanel } from "@/components/borrowings-panel";
import { ERDDiagram } from "@/components/erd-diagram";
import { StatsCards } from "@/components/stats-cards";
import { DjangoCodeViewer } from "@/components/django-code-viewer";
import { SetupInstructions } from "@/components/setup-instructions";
import { Badge } from "@/components/ui/badge";
import {
  Library,
  BookOpen,
  User,
  Users,
  ArrowRightLeft,
  Database,
  Code,
  Rocket,
  Monitor,
} from "lucide-react";

type View = "code" | "demo";

export default function Page() {
  const [view, setView] = useState<View>("code");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Library className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="flex items-center gap-2 text-lg font-bold text-foreground leading-tight text-balance">
                Library Management System
              </h1>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                Django REST Framework
                <Badge variant="secondary" className="px-1.5 py-0 text-[10px] font-mono">
                  CRUD
                </Badge>
              </p>
            </div>
          </div>

          {/* View Toggle */}
          <div className="flex items-center rounded-lg border bg-secondary/50 p-0.5">
            <button
              type="button"
              onClick={() => setView("code")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                view === "code"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Code className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Django Code</span>
              <span className="sm:hidden">Code</span>
            </button>
            <button
              type="button"
              onClick={() => setView("demo")}
              className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                view === "demo"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Live Demo</span>
              <span className="sm:hidden">Demo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {view === "code" ? (
          <div className="flex flex-col gap-10">
            {/* ERD Section */}
            <ERDDiagram />

            {/* Django Code Files */}
            <DjangoCodeViewer />

            {/* Setup & API Reference */}
            <SetupInstructions />
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {/* Stats Overview */}
            <StatsCards />

            {/* Interactive Demo Info */}
            <div className="flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3">
              <Rocket className="h-5 w-5 text-primary shrink-0" />
              <p className="text-sm text-foreground">
                <strong>Interactive Demo:</strong> This live demo mirrors the
                Django DRF API behavior. All CRUD operations (Create, Read,
                Update, Delete) work identically to the Django ViewSets defined
                in the code.
              </p>
            </div>

            {/* Tab Panels */}
            <Tabs defaultValue="authors" className="w-full">
              <TabsList className="w-full justify-start overflow-x-auto">
                <TabsTrigger value="authors" className="gap-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">Authors</span>
                </TabsTrigger>
                <TabsTrigger value="books" className="gap-2">
                  <BookOpen className="h-4 w-4" />
                  <span className="hidden sm:inline">Books</span>
                </TabsTrigger>
                <TabsTrigger value="members" className="gap-2">
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">Members</span>
                </TabsTrigger>
                <TabsTrigger value="borrowings" className="gap-2">
                  <ArrowRightLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Borrowings</span>
                </TabsTrigger>
                <TabsTrigger value="erd" className="gap-2">
                  <Database className="h-4 w-4" />
                  <span className="hidden sm:inline">ERD</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="authors">
                <AuthorsPanel />
              </TabsContent>
              <TabsContent value="books">
                <BooksPanel />
              </TabsContent>
              <TabsContent value="members">
                <MembersPanel />
              </TabsContent>
              <TabsContent value="borrowings">
                <BorrowingsPanel />
              </TabsContent>
              <TabsContent value="erd">
                <ERDDiagram />
              </TabsContent>
            </Tabs>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-xs text-muted-foreground">
            Library Management System &mdash; Django + DRF
          </p>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">Python</Badge>
            <Badge variant="secondary" className="text-xs">Django 4.2</Badge>
            <Badge variant="secondary" className="text-xs">DRF 3.14</Badge>
          </div>
        </div>
      </footer>
    </div>
  );
}
