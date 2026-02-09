"use client";

import { useAuthors, useBooks, useMembers, useBorrowings } from "@/lib/api-hooks";
import type { BookWithAuthor, BorrowingWithDetails } from "@/lib/models";
import { BookOpen, Users, User, ArrowRightLeft } from "lucide-react";

export function StatsCards() {
  const { data: authors } = useAuthors();
  const { data: books } = useBooks();
  const { data: members } = useMembers();
  const { data: borrowings } = useBorrowings();

  const availableBooks =
    books?.filter((b: BookWithAuthor) => b.available).length ?? 0;
  const activeBorrowings =
    borrowings?.filter((b: BorrowingWithDetails) => !b.return_date).length ?? 0;

  const stats = [
    {
      label: "Total Authors",
      value: authors?.length ?? 0,
      icon: User,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Total Books",
      value: books?.length ?? 0,
      sub: `${availableBooks} available`,
      icon: BookOpen,
      color: "text-accent",
      bg: "bg-accent/10",
    },
    {
      label: "Total Members",
      value: members?.length ?? 0,
      icon: Users,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Active Loans",
      value: activeBorrowings,
      sub: `${borrowings?.length ?? 0} total`,
      icon: ArrowRightLeft,
      color: "text-amber-600",
      bg: "bg-amber-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex flex-col gap-2 rounded-lg border bg-card p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">
              {stat.label}
            </span>
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.bg}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">
              {stat.value}
            </span>
            {stat.sub && (
              <span className="text-xs text-muted-foreground">{stat.sub}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
