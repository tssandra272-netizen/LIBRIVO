import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="bg-[#F8F3E8] px-6 lg:px-10 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#58151D] rounded-2xl px-7 py-14 md:px-16 text-center relative overflow-hidden">

          <div className="absolute -top-16 -right-12 w-48 h-48 rounded-full border border-[#D8B66E]/20" />
          <div className="absolute -bottom-20 -left-10 w-56 h-56 rounded-full border border-[#D8B66E]/20" />

          <div className="relative z-10">
            <div className="flex justify-center mb-5">
              <div className="bg-white/10 p-4 rounded-full">
                <BookOpen size={30} className="text-[#D8B66E]" />
              </div>
            </div>

            <p className="text-[#D8B66E] text-xs uppercase tracking-[3px] mb-4">
              Your Next Chapter Starts Here
            </p>

            <h2 className="text-3xl md:text-5xl font-semibold text-white leading-tight max-w-3xl mx-auto">
              Ready to Discover Your Next Favourite Book?
            </h2>

            <p className="text-white/75 text-sm md:text-base leading-7 max-w-xl mx-auto mt-5">
              Join the LIBRIVO reading community. Explore books, choose a
              membership, and enjoy a new reading experience.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <Link
                to="/memberships"
                className="bg-[#D8B66E] text-[#58151D] px-7 py-4 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-white transition"
              >
                Join LIBRIVO
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/catalogue"
                className="border border-white/60 text-white px-7 py-4 rounded-full text-sm hover:bg-white hover:text-[#58151D] transition"
              >
                Explore Books
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}