import type { Metadata } from "next";
import { BooksClient } from "@/components/BooksClient";

const title = "Bookshelf";
const description =
  "Interactive bookshelf and short reading notes on systems, habits, business, philosophy, and engineering.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/books" },
  openGraph: {
    title,
    description,
    url: "/books",
  },
};

export default function BooksPage() {
  return <BooksClient />;
}
