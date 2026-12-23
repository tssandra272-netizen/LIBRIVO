import { Link } from "react-router-dom";

import {
  ArrowRight,
  Search,
  BookOpen,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-[#F8F3E8] px-6 lg:px-10 py-16 md:py-24">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>

          {/* Small Label */}
          <div className="inline-flex items-center gap-2 bg-[#EFE5D3] px-4 py-2 rounded-full mb-6">

            <BookOpen size={16} className="text-[#58151D]" />

            <span className="font-['Lato'] text-xs text-[#58151D] font-medium">
              Physical Book Rental & Community Library  ────
            </span>

          </div>

          {/* Main Heading */}
          <h1 className="leading-[1.15] tracking-tight">

            <span className="block font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#30251F]">
              One Membership.
            </span>

            <span className="block font-['Playfair_Display'] italic font-normal text-4xl sm:text-5xl lg:text-6xl text-[#58151D] mt-2">
              Thousands of Books.
            </span>

          </h1>

          {/* Description */}
          <p className="font-['Lato'] text-[#766B60] text-base leading-7 mt-6 max-w-lg">
            Explore a world of books with LIBRIVO. Rent your favourite reads,
            share books from your personal shelf, and connect with a community
            of passionate readers.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">

            {/* Explore Books */}
            <Link
              to="/catalogue"
              className="font-['Lato'] bg-[#58151D] text-white px-7 py-4 rounded-full text-sm flex items-center gap-3 hover:bg-[#76232D] transition-all duration-300"
            >
              Explore Books
              <ArrowRight size={17} />
            </Link>

            {/* View Memberships */}
            <Link
              to="/memberships"
              className="font-['Lato'] bg-[#D8B66E] text-[#30251F] px-7 py-4 rounded-full text-sm font-semibold flex items-center gap-3 hover:bg-[#C9A354] transition-all duration-300"
            >
              View Memberships
              <ArrowRight size={17} />
            </Link>

          </div>

          {/* Search Bar */}
          <div className="mt-8 bg-white border border-[#DED5C7] rounded-full p-2 flex items-center max-w-md shadow-sm">

            <Search
              size={19}
              className="text-[#A99B89] ml-3 shrink-0"
            />

            <input
              type="text"
              placeholder="Search your favourite books..."
              className="font-['Lato'] flex-1 min-w-0 px-3 py-2 text-sm outline-none bg-transparent text-[#30251F] placeholder:text-[#A99B89]"
            />

            <Link
              to="/catalogue"
              className="font-['Lato'] bg-[#58151D] text-white px-5 py-3 rounded-full text-xs hover:bg-[#76232D] transition"
            >
              Search
            </Link>

          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-3 gap-4 mt-9 max-w-md">

            <div>
              <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#58151D]">
                15+
              </h3>

              <p className="font-['Lato'] text-xs text-[#766B60] mt-1">
                Book Genres
              </p>
            </div>

            <div className="border-l border-[#DED5C7] pl-4">
              <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#58151D]">
                10–30
              </h3>

              <p className="font-['Lato'] text-xs text-[#766B60] mt-1">
                Rental Days
              </p>
            </div>

            <div className="border-l border-[#DED5C7] pl-4">
              <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-[#58151D]">
                100%
              </h3>

              <p className="font-['Lato'] text-xs text-[#766B60] mt-1">
                Quality Books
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

          {/* Bottom Floating Card */}
          <div className="absolute -bottom-6 -left-4 md:-left-8 bg-white rounded-xl shadow-lg p-5 max-w-[220px]">

            <div className="flex items-center gap-3">

              <div className="bg-[#F0E7D7] p-3 rounded-full">

                <div className="relative">

                  <BookOpen
                    size={25}
                    strokeWidth={1.7}
                    className="text-[#58151D]"
                  />

                  <div className="absolute top-[9px] left-[5px] w-[6px] border-t border-[#58151D]" />
                  <div className="absolute top-[13px] left-[5px] w-[6px] border-t border-[#58151D]" />

                  <div className="absolute top-[9px] right-[5px] w-[6px] border-t border-[#58151D]" />
                  <div className="absolute top-[13px] right-[5px] w-[6px] border-t border-[#58151D]" />

                </div>

              </div>

              <div>
                <p className="font-['Playfair_Display'] text-xl font-semibold text-[#58151D]">
                  Read More
                </p>

                <p className="font-['Lato'] text-xs text-[#766B60]">
                  Share More Stories
                </p>
              </div>

            </div>

          </div>

          {/* Top Floating Brand Card */}
          <div className="absolute -top-5 -right-3 bg-[#D8B66E] text-[#30251F] rounded-xl px-5 py-4 shadow-lg">

            <div className="flex items-center gap-2 mb-2">

              <Sparkles size={15} />

              <span className="font-['Lato'] text-xs font-medium tracking-wide">
                A WORLD OF STORIES
              </span>

            </div>

            <p className="font-['Playfair_Display'] text-xl font-semibold italic">
              Your Next Chapter
            </p>

            <p className="font-['Lato'] text-xs mt-1">
              Starts Here.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}