import { Link, useNavigate } from "react-router-dom";
import { Star, ArrowRight, BookOpen } from "lucide-react";

export default function BookCard({ book }) {
  const navigate = useNavigate();

  const handleRent = () => {
    navigate(`/rent/${book.id}`, {
      state: { book },
    });
  };

  return (
    <div className="bg-[#FCFAF5] border border-[#DED5C7] rounded-xl overflow-hidden group hover:shadow-lg transition duration-300">

      {/* Book Image */}
      <div className="h-[280px] bg-[#EEE7DA] flex items-center justify-center p-6 relative">

        <img
          src={book.image}
          alt={book.title}
          className="h-full max-w-full object-cover rounded-md shadow-md group-hover:scale-105 transition duration-300"
        />

        <span className="absolute top-4 right-4 bg-[#58151D] text-white text-[10px] px-3 py-1 rounded-full">
          {book.language || "English"}
        </span>

      </div>

      {/* Book Details */}
      <div className="p-6">

        <p className="text-[10px] uppercase tracking-wider text-[#A47B3C] mb-2">
          {book.category || book.genre}
        </p>

        <h3 className="text-lg font-semibold text-[#30251F]">
          {book.title}
        </h3>

        <p className="text-sm text-[#766B60] mt-1">
          By {book.author}
        </p>

        {/* Price and Rating */}
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-[#DED5C7]">

          <div>
            <p className="text-xs text-[#766B60]">
              Rental Price
            </p>

            <p className="text-lg font-semibold text-[#58151D]">
              ₹{book.price}
            </p>
          </div>

          <div className="flex items-center gap-1 text-xs text-[#A47B3C]">
            <Star size={15} fill="currentColor" />
            {book.rating || "4.5"}
          </div>

        </div>

        {/* View Book Button */}
        <Link
          to={`/catalogue/${book.id}`}
          className="mt-5 flex items-center justify-center gap-2 w-full border border-[#58151D] text-[#58151D] py-3 rounded-full text-xs hover:bg-[#F3EAE4] transition"
        >
          View Book
          <ArrowRight size={14} />
        </Link>

        {/* Rent Now Button */}
        <button
          onClick={handleRent}
          className="mt-3 flex items-center justify-center gap-2 w-full bg-[#58151D] text-white py-3 rounded-full text-xs hover:bg-[#76232D] transition"
        >
          <BookOpen size={15} />
          Rent Now
        </button>

      </div>
    </div>
  );
}