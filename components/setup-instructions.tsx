"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Copy, Terminal } from "lucide-react";

const steps = [
  {
    title: "Install Dependencies",
    command: "pip install django djangorestframework",
  },
  {
    title: "Run Migrations",
    command: "cd django_project\npython manage.py makemigrations library\npython manage.py migrate",
  },
  {
    title: "Create Superuser (Optional)",
    command: "python manage.py createsuperuser",
  },
  {
    title: "Run Development Server",
    command: "python manage.py runserver",
  },
];

const endpoints = [
  { method: "GET", path: "/api/authors/", desc: "List all authors" },
  { method: "POST", path: "/api/authors/", desc: "Create an author" },
  { method: "GET", path: "/api/authors/{id}/", desc: "Retrieve an author" },
  { method: "PUT", path: "/api/authors/{id}/", desc: "Update an author" },
  { method: "DELETE", path: "/api/authors/{id}/", desc: "Delete an author" },
  { method: "GET", path: "/api/books/", desc: "List all books" },
  { method: "POST", path: "/api/books/", desc: "Create a book" },
  { method: "GET", path: "/api/books/{id}/", desc: "Retrieve a book" },
  { method: "PUT", path: "/api/books/{id}/", desc: "Update a book" },
  { method: "DELETE", path: "/api/books/{id}/", desc: "Delete a book" },
  { method: "GET", path: "/api/members/", desc: "List all members" },
  { method: "POST", path: "/api/members/", desc: "Create a member" },
  { method: "GET", path: "/api/members/{id}/", desc: "Retrieve a member" },
  { method: "PUT", path: "/api/members/{id}/", desc: "Update a member" },
  { method: "DELETE", path: "/api/members/{id}/", desc: "Delete a member" },
  { method: "GET", path: "/api/borrowings/", desc: "List all borrowings" },
  { method: "POST", path: "/api/borrowings/", desc: "Create a borrowing" },
  { method: "GET", path: "/api/borrowings/{id}/", desc: "Retrieve a borrowing" },
  { method: "PUT", path: "/api/borrowings/{id}/", desc: "Update a borrowing (return)" },
  { method: "DELETE", path: "/api/borrowings/{id}/", desc: "Delete a borrowing" },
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
      className="h-6 w-6 text-muted-foreground hover:text-foreground"
      aria-label="Copy command"
    >
      {copied ? (
        <Check className="h-3 w-3 text-accent" />
      ) : (
        <Copy className="h-3 w-3" />
      )}
    </Button>
  );
}

function MethodBadge({ method }: { method: string }) {
  const colorMap: Record<string, string> = {
    GET: "bg-primary/10 text-primary",
    POST: "bg-accent/10 text-accent",
    PUT: "bg-amber-500/10 text-amber-600",
    DELETE: "bg-destructive/10 text-destructive",
  };

  return (
    <span
      className={`inline-block w-16 rounded px-1.5 py-0.5 text-center font-mono text-xs font-bold ${colorMap[method] || ""}`}
    >
      {method}
    </span>
  );
}

export function SetupInstructions() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground">
          Setup & API Reference
        </h2>
        <p className="text-sm text-muted-foreground">
          How to run the Django project and all available REST endpoints
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Setup Steps */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Terminal className="h-4 w-4" />
              Quick Setup
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {steps.map((step, i) => (
              <div key={step.title} className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {step.title}
                  </span>
                </div>
                <div className="ml-7 flex items-start justify-between rounded-md bg-secondary/50 p-2.5">
                  <pre className="font-mono text-xs text-foreground leading-relaxed whitespace-pre-wrap">
                    {step.command}
                  </pre>
                  <CopyButton text={step.command} />
                </div>
              </div>
            ))}

            <div className="mt-2 rounded-md border border-primary/20 bg-primary/5 p-3">
              <p className="text-xs text-foreground leading-relaxed">
                <strong>Project Structure:</strong>
              </p>
              <pre className="mt-1.5 font-mono text-xs text-muted-foreground leading-relaxed">
{`django_project/
  manage.py
  requirements.txt
  library_project/
    settings.py
    urls.py
    wsgi.py
  library/
    models.py
    serializers.py
    views.py
    admin.py
    apps.py`}
              </pre>
            </div>
          </CardContent>
        </Card>

        {/* API Endpoints Reference */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              API Endpoints
              <Badge variant="secondary" className="font-mono text-xs">
                DRF Router
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-4">
              {["authors", "books", "members", "borrowings"].map(
                (resource) => (
                  <div key={resource} className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-foreground uppercase tracking-wider">
                      {resource}
                    </span>
                    <div className="rounded-md bg-secondary/30 p-2">
                      {endpoints
                        .filter((ep) => ep.path.includes(resource))
                        .map((ep) => (
                          <div
                            key={`${ep.method}-${ep.path}`}
                            className="flex items-center gap-2 py-1"
                          >
                            <MethodBadge method={ep.method} />
                            <span className="font-mono text-xs text-foreground">
                              {ep.path}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                )
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
