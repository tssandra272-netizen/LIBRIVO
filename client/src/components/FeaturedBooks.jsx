import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Star,
  ArrowRight,
  Bookmark,
} from "lucide-react";

const books = [
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    category: "Mystery & Thriller",
    language: "English",
    price: "₹149",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Development",
    language: "English",
    price: "₹129",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    language: "English",
    price: "₹119",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
  {
    title: "Aadujeevitham",
    author: "Benyamin",
    category: "Malayalam Novel",
    language: "Malayalam",
    price: "₹99",
    rating: "4.8",
    image:
      "https://greenbooksindia.com/image/cachewebp/catalog/Books%20cover/Aadujeevitham%20Lim/adujeevitham%20280th%20front%20cover-189x270.webp",
  },
  {
    title: "Ettavum Priyappetta Ninnodu",
    author: "Nimna Vijay",
    category: "Romance",
    language: "Malayalam",
    price: "₹129",
    rating: "4.9",
    image:
      "https://static.wixstatic.com/media/c3a67f_1eaf184cd1ca42fab65acc438c3e4405~mv2.jpg/v1/fill/w_719%2Ch_1077%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/c3a67f_1eaf184cd1ca42fab65acc438c3e4405~mv2.jpg",
  },
  {
    title: "Ettavum Priyappetta Ennodu",
    author: "Nimna Vijay",
    category: "Self Development",
    language: "Malayalam",
    price: "₹129",
    rating: "4.9",
    image:
      "https://instapdf.in/wp-content/uploads/img/2024/03/ettavum-priyappetta-ennodu.webp",
  },
  {
    title: "Ram C/O Anandhi",
    author: "Akhil P. Dharmajan",
    category: "Fiction",
    language: "Malayalam",
    price: "₹149",
    rating: "4.9",
    image:
      "https://www.crossword.in/cdn/shop/files/ram-c-o-anandhi-paperback-akhil-p-dharmajan-bk0472758-43812755538137.jpg?v=1775115453&width=1200",
  },
  {
    title: "Ananthabhadram",
    author: "Sunil Parameswaran",
    category: "Fantasy",
    language: "Malayalam",
    price: "₹119",
    rating: "4.8",
    image:
      "https://g.sdlcdn.com/imgs/k/w/w/Ananthabhadram-11th-Edition-Malayalam-Novel-SDL958892178-2-86256.jpg?h=995&sharp=7&trim=10&w=850",
  },
];

export default function FeaturedBooks() {
  const [savedBooks, setSavedBooks] = useState([]);
  const [favoriteBooks, setFavoriteBooks] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All Books");

  const filters = [
    "All Books",
    "Popular",
    "Recently Added",
    "Top Rated",
  ];

  const toggleSave = (title) => {
    setSavedBooks((prev) =>
      prev.includes(title)
        ? prev.filter((book) => book !== title)
        : [...prev, title]
    );
  };

  const toggleFavorite = (title) => {
    setFavoriteBooks((prev) =>
      prev.includes(title)
        ? prev.filter((book) => book !== title)
        : [...prev, title]
    );
  };

  const filteredBooks =
    activeFilter === "Top Rated"
      ? books.filter((book) => Number(book.rating) >= 4.8)
      : activeFilter === "Popular"
        ? books.filter((book) => Number(book.rating) >= 4.7)
        : activeFilter === "Recently Added"
          ? books.slice(3)
          : books;

  return (
    <section className="bg-[#F8F3E8] px-6 lg:px-10 py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">

          <div>
            <p className="font-['Lato'] text-[#A47B3C] text-xs font-semibold uppercase tracking-[3px] mb-3">
              The Collection
            </p>

            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#58151D]">
              Curated & Recently Added Books
            </h2>

            <p className="font-['Lato'] text-[#766B60] text-sm md:text-base mt-3 leading-7 max-w-xl">
              Sample catalog titles showing how platform-curated and
              member-contributed books appear on LIBRIVO.
            </p>
          </div>

          <Link
            to="/catalogue"
            className="font-['Lato'] flex items-center gap-2 text-sm font-semibold text-[#58151D] mt-5 md:mt-0 hover:gap-3 transition-all"
          >
            Explore Catalogue
            <ArrowRight size={16} />
          </Link>

        </div>

        {/* Filter Buttons */}
        <div className="flex flex-nowrap overflow-x-auto gap-3 mb-8 pb-2">

          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setActiveFilter(item)}
              className={`shrink-0 px-5 py-2 rounded-full text-xs border transition font-['Lato'] ${
                activeFilter === item
                  ? "bg-[#58151D] text-white border-[#58151D]"
                  : "bg-transparent text-[#766B60] border-[#DED5C7] hover:border-[#58151D] hover:text-[#58151D]"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Book Cards */}
        <div className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-5 pb-8 items-stretch sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 lg:gap-7">

          {filteredBooks.map((book) => (

            <div
              key={book.title}
              className="min-w-[85%] sm:min-w-0 snap-center bg-[#FCFAF5] border border-[#DED5C7] rounded-xl overflow-hidden group hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >

              {/* Book Image */}
              <div className="relative h-[280px] bg-[#EEE7DA] flex items-center justify-center p-6">

                <img
                  src={book.image}
                  alt={`${book.title} book cover`}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-full w-auto max-w-full object-contain rounded-md shadow-md group-hover:scale-105 transition duration-300"
                />

                {/* Save and Favourite Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">

                  {/* Save Button */}
                  <button
                    onClick={() => toggleSave(book.title)}
                    aria-label={`Save ${book.title}`}
                    title={
                      savedBooks.includes(book.title)
                        ? "Remove saved book"
                        : "Save book"
                    }
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition ${
                      savedBooks.includes(book.title)
                        ? "bg-[#58151D] text-[#D8B66E]"
                        : "bg-white text-[#58151D] hover:bg-[#58151D] hover:text-white"
                    }`}
                  >
                    <Bookmark
                      size={18}
                      fill={
                        savedBooks.includes(book.title)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  {/* Favourite Button */}
                  <button
                    onClick={() => toggleFavorite(book.title)}
                    aria-label={`Favourite ${book.title}`}
                    title={
                      favoriteBooks.includes(book.title)
                        ? "Remove favourite"
                        : "Add favourite"
                    }
                    className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md transition ${
                      favoriteBooks.includes(book.title)
                        ? "bg-[#58151D] text-[#D8B66E]"
                        : "bg-white text-[#58151D] hover:bg-[#58151D] hover:text-white"
                    }`}
                  >
                    <Star
                      size={18}
                      fill={
                        favoriteBooks.includes(book.title)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                </div>

              </div>

              {/* Book Details */}
              <div className="p-6">

                <div className="flex items-center justify-between mb-2 gap-2">

                  <p className="text-[10px] uppercase tracking-wider text-[#A47B3C] font-semibold">
                    {book.category}
                  </p>

                  <span className="text-[10px] bg-[#F0E7D7] text-[#58151D] px-3 py-1 rounded-full whitespace-nowrap">
                    {book.language}
                  </span>

                </div>

                <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#30251F]">
                  {book.title}
                </h3>

                <p className="font-['Lato'] text-sm text-[#766B60] mt-1">
                  By {book.author}
                </p>

                {/* Price and Rating */}
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#DED5C7]">

                  <div>
                    <p className="font-['Lato'] text-xs text-[#766B60]">
                      Rental Price
                    </p>

                    <p className="font-['Lato'] text-lg font-semibold text-[#58151D]">
                      {book.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-xs text-[#A47B3C]">
                    <Star size={15} fill="currentColor" />
                    {book.rating}
                  </div>

                </div>

                {/* View Book Button */}
                <Link
                  to="/catalogue"
                  className="font-['Lato'] mt-5 flex items-center justify-center gap-2 w-full bg-[#58151D] text-white py-3 rounded-full text-xs font-semibold hover:bg-[#76232D] transition"
                >
                  View Book
                  <ArrowRight size={14} />
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}