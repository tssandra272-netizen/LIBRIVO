import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import { books } from "../data/books";

export default function Catalogue() {
  const [params] = useSearchParams();

  const [search, setSearch] = useState(
    params.get("search") || ""
  );

  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author} ${book.genre}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="font-display text-5xl mb-8">
        Book Catalogue
      </h1>

      <input
        type="text"
        placeholder="Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border border-line p-4 rounded-full w-full mb-10"
      />

      <div className="grid md:grid-cols-3 gap-6">

        {filteredBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}

      </div>

      {filteredBooks.length === 0 && (
        <p className="text-muted">No books found.</p>
      )}

    </section>
  );
}
