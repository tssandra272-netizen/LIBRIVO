import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function CommunitySection() {
  return (
    <section className="w-full bg-[#F8F3E8] py-12 md:py-16 border-y border-[#E5DCCB]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Library Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000"
              alt="LIBRIVO community library"
              className="w-full h-[260px] md:h-[320px] object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Content */}
          <div>

            <p className="text-[#8B6536] text-[10px] uppercase tracking-[2px]">
               ──── Community Book Sharing
            </p>

            <h2 className="font-serif text-3xl md:text-4xl text-[#30251F] mt-3 leading-tight">
              Share Books From
              <br />
              Your Personal Shelf
            </h2>

            <p className="text-[#766B60] text-sm leading-7 mt-5">
              Every registered member can act as both a reader and a book contributor. Submit personally owned titles with photos and condition notes—our administrators verify every listing, coordinate pickup, and protect your private contact details.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 mt-7 bg-[#D8B66E] text-[#351015] px-6 py-3 rounded-full text-xs hover:bg-[#C9A45B] transition"
            >
              Explore Community Model
              <ArrowRight size={15} />
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}