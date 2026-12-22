import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";

export default function BookCard({ book }) {
  return (
    <div className="bg-[#FCFAF5] border border-[#DED5C7] rounded-xl overflow-hidden group hover:shadow-lg transition duration-300">

      <div className="h-[280px] bg-[#EEE7DA] flex items-center justify-center p-6">
        <img
          src={book.image}
          alt={book.title}
          className="h-full max-w-full object-cover rounded-md shadow-md group-hover:scale-105 transition duration-300"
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
          View Book
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}