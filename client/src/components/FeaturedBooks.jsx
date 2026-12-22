import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";

const books = [
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    category: "Mystery & Thriller",
    price: "₹149",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    price: "₹129",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    price: "₹119",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
];

export default function FeaturedBooks() {
  return (
    <section className="bg-[#F8F3E8] px-6 lg:px-10 py-20">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <p className="text-[#A47B3C] text-xs uppercase tracking-[3px] mb-3">
              Handpicked For You
            </p>

            <h2 className="text-3xl md:text-4xl font-semibold text-[#58151D]">
              Curated & Recently Added Books
            </h2>

            <p className="text-[#766B60] text-sm mt-3">
              Discover popular reads and fresh additions to our collection.
            </p>
          </div>

          <Link
            to="/catalogue"
            className="flex items-center gap-2 text-sm font-semibold text-[#58151D] mt-5 md:mt-0"
          >
            Explore Catalogue <ArrowRight size={16} />
          </Link>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          {["All Books", "Popular", "Recently Added", "Top Rated"].map(
            (item, index) => (
              <button
                key={item}
                className={`px-5 py-2 rounded-full text-xs border transition ${
                  index === 0
                    ? "bg-[#58151D] text-white border-[#58151D]"
                    : "bg-transparent text-[#766B60] border-[#DED5C7] hover:border-[#58151D] hover:text-[#58151D]"
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        {/* Book Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {books.map((book, index) => (
            <div
              key={index}
              className="bg-[#FCFAF5] border border-[#DED5C7] rounded-xl overflow-hidden group hover:shadow-lg transition duration-300"
            >
              <div className="h-[280px] bg-[#EEE7DA] flex items-center justify-center p-6">
                <img
                  src={book.image}
                  alt={book.title}
                  className="h-full w-auto max-w-full object-cover rounded-md shadow-md group-hover:scale-105 transition duration-300"
                />
              </div>

              <div className="p-6">
                <p className="text-[10px] uppercase tracking-wider text-[#A47B3C] mb-2">
                  {book.category}
                </p>

                <h3 className="text-lg font-semibold text-[#30251F]">
                  {book.title}
                </h3>

                <p className="text-sm text-[#766B60] mt-1">
                  By {book.author}
                </p>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#DED5C7]">
                  <div>
                    <p className="text-xs text-[#766B60]">Rental Price</p>
                    <p className="text-lg font-semibold text-[#58151D]">
                      {book.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-[#A47B3C]">
                    <Star size={15} fill="currentColor" />
                    {book.rating}
                  </div>
                </div>

                <Link
                  to="/catalogue"
                  className="mt-5 flex items-center justify-center gap-2 w-full bg-[#58151D] text-white py-3 rounded-full text-xs hover:bg-[#76232D] transition"
                >
                  View Book <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}