import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, X, SlidersHorizontal } from "lucide-react";
import BookCard from "../components/BookCard";
import { books } from "../data/books";

const categories = [
  "Fiction",
  "Mystery & Thriller",
  "Romance",
  "Self Development",
  "Science Fiction",
  "Biography",
  "Malayalam Fiction",
  "Malayalam Biography",
  "Malayalam Thriller",
];

export default function Catalogue() {
  const [params, setParams] = useSearchParams();

  const selectedCategory = params.get("category") || "";
  const [search, setSearch] = useState(params.get("search") || "");

  useEffect(() => {
    setSearch(params.get("search") || "");
  }, [params]);

  const handleCategoryChange = (e) => {
    const category = e.target.value;
    const newParams = new URLSearchParams(params);

    if (category) {
      newParams.set("category", category);
    } else {
      newParams.delete("category");
    }

    setParams(newParams);
  };

  const clearFilters = () => {
    setSearch("");
    setParams({});
  };

  const filteredBooks = books.filter((book) => {
    const searchText = `
      ${book.title}
      ${book.author}
      ${book.genre}
      ${book.category}
      ${book.language}
    `.toLowerCase();

    const matchesSearch = searchText.includes(search.toLowerCase());

    const bookCategory = (book.category || "").toLowerCase().trim();
    const bookGenre = (book.genre || "").toLowerCase().trim();

    const matchesCategory =
      !selectedCategory ||
      bookCategory === selectedCategory.toLowerCase().trim() ||
      bookGenre === selectedCategory.toLowerCase().trim();

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      {/* Heading */}
      <div className="mb-10">
        <p className="text-xs uppercase tracking-[4px] text-[#A47B3C] mb-3">
          LIBRIVO COLLECTION
        </p>

        <h1 className="text-4xl md:text-5xl font-serif text-[#58151D] mb-4">
          {selectedCategory || "Book Catalogue"}
        </h1>

        <p className="text-[#766B60]">
          Discover your next favourite book from our collection.
        </p>
      </div>

      {/* Search and Category Filter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">

        {/* Search */}
        <div className="relative">
          <Search
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#A47B3C]"
          />

          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-[#DED5C7] bg-[#FCFAF5] rounded-full py-4 pl-14 pr-5 outline-none focus:border-[#A47B3C] text-[#30251F]"
          />
        </div>

        {/* Select Categories */}
        <div className="relative">
          <SlidersHorizontal
            size={19}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#A47B3C] pointer-events-none"
          />

          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="w-full appearance-none border border-[#DED5C7] bg-[#FCFAF5] rounded-full py-4 pl-14 pr-5 outline-none focus:border-[#A47B3C] text-[#30251F] cursor-pointer"
          >
            <option value="">Select Categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* Selected Category */}
      {selectedCategory && (
        <div className="flex items-center gap-3 mb-8">

          <span className="text-sm text-[#766B60]">
            Selected Category:
          </span>

          <span className="bg-[#58151D] text-white px-4 py-2 rounded-full text-sm">
            {selectedCategory}
          </span>

          <button
            onClick={clearFilters}
            className="flex items-center gap-1 text-sm text-[#A47B3C] hover:text-[#58151D]"
          >
            <X size={15} />
            Clear
          </button>

        </div>
      )}

      {/* Book Count */}
      <p className="text-sm text-[#766B60] mb-6">
        {filteredBooks.length} books found
      </p>

      {/* Book Cards */}
      {filteredBooks.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}

        </div>

      ) : (

        <div className="text-center py-20">

          <h2 className="text-2xl font-serif text-[#58151D] mb-3">
            No Books Found
          </h2>

          <p className="text-[#766B60] mb-5">
            No books are available in this category.
          </p>

          <button
            onClick={clearFilters}
            className="bg-[#58151D] text-white px-6 py-3 rounded-full text-sm hover:bg-[#76232D] transition"
          >
            View All Books
          </button>

        </div>

      )}

    </section>
  );
}