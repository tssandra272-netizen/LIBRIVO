import { Link } from "react-router-dom";
import { ArrowRight, Search, BookOpen, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-[#F8F3E8] px-6 lg:px-10 py-16 md:py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <div className="inline-flex items-center gap-2 bg-[#EFE5D3] px-4 py-2 rounded-full mb-6">
            <BookOpen size={15} className="text-[#58151D]" />
            <span className="text-xs font-sans text-[#58151D] font-medium">
              Your Community Book Rental Platform
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#58151D] leading-[1.15] tracking-tight">
            One Membership.
            <br />
            Thousands of Books.
          </h1>

          <p className="font-sans text-[#766B60] text-base leading-7 mt-6 max-w-lg">
            Explore a world of books with LIBRIVO. Rent your favourite reads,
            share books from your personal shelf, and connect with a community
            of passionate readers.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/catalogue"
              className="font-sans bg-[#58151D] text-white px-7 py-4 rounded-full text-sm flex items-center gap-3 hover:bg-[#76232D] transition"
            >
              Explore Books
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/memberships"
              className="font-sans border border-[#58151D] text-[#58151D] px-7 py-4 rounded-full text-sm hover:bg-[#58151D] hover:text-white transition"
            >
              View Memberships
            </Link>
          </div>

          {/* Search Bar */}
          <div className="mt-10 bg-white border border-[#DED5C7] rounded-full p-2 flex items-center max-w-md shadow-sm">
            <Search size={19} className="text-[#A99B89] ml-3" />

            <input
              type="text"
              placeholder="Search your favourite books..."
              className="font-sans flex-1 min-w-0 px-3 py-2 text-sm outline-none bg-transparent text-[#30251F] placeholder:text-[#A99B89]"
            />

            <Link
              to="/catalogue"
              className="font-sans bg-[#58151D] text-white px-5 py-3 rounded-full text-xs"
            >
              Search
            </Link>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-3 gap-4 mt-8 max-w-md">

            <div>
              <h3 className="font-serif text-2xl font-semibold text-[#58151D]">
                15+ Genres
              </h3>
              <p className="font-sans text-xs text-[#766B60] mt-1">
                Sample categories
              </p>
            </div>

            <div className="border-l border-[#DED5C7] pl-4">
              <h3 className="font-serif text-2xl font-semibold text-[#58151D]">
                10–30 Days
              </h3>
              <p className="font-sans text-xs text-[#766B60] mt-1">
                Flexible windows
              </p>
            </div>

            <div className="border-l border-[#DED5C7] pl-4">
              <h3 className="font-serif text-2xl font-semibold text-[#58151D]">
                100%
              </h3>
              <p className="font-sans text-xs text-[#766B60] mt-1">
                Inspected copies
              </p>
            </div>

          </div>

        </div>

        {/* Right Image */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden h-[400px] md:h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200"
              alt="Beautiful library filled with books"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white rounded-xl shadow-lg p-5 max-w-[220px]">
            <div className="flex items-center gap-3">
              <div className="bg-[#F0E7D7] p-3 rounded-full">
                <BookOpen size={22} className="text-[#58151D]" />
              </div>

              <div>
                <p className="font-serif text-xl font-semibold text-[#58151D]">
                  Read More
                </p>
                <p className="font-sans text-xs text-[#766B60]">
                  Share More Stories
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -top-5 -right-3 bg-[#58151D] text-white rounded-xl px-5 py-4 shadow-lg">
            <p className="font-sans text-xs text-[#D8B66E]">Welcome to</p>
            <p className="font-serif text-xl font-semibold">LIBRIVO</p>
          </div>
        </div>

      </div>
    </section>
  );
}