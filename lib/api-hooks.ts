import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function useAuthors() {
  return useSWR("/api/authors", fetcher);
}

export function useBooks() {
  return useSWR("/api/books", fetcher);
}

export function useMembers() {
  return useSWR("/api/members", fetcher);
}

export function useBorrowings() {
  return useSWR("/api/borrowings", fetcher);
}
