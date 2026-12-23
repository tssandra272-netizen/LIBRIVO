import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";

export default function CallToAction() {
  return (
    <section className="bg-[#F8F3E8] px-6 lg:px-10 py-12">
      <div className="max-w-7xl mx-auto">

        <div className="bg-[#58151D] rounded-2xl px-6 py-10 md:px-12 md:py-11 text-center relative overflow-hidden">

          <div className="absolute -top-16 -right-12 w-40 h-40 rounded-full border border-[#D8B66E]/20" />
          <div className="absolute -bottom-20 -left-10 w-44 h-44 rounded-full border border-[#D8B66E]/20" />

          <div className="relative z-10">

            <div className="flex justify-center mb-4">
              <div className="bg-white/10 p-3 rounded-full">
                <BookOpen size={26} className="text-[#D8B66E]" />
              </div>
            </div>

            <p className="font-['Lato'] font-normal text-[#D8B66E] text-xs uppercase tracking-[3px] mb-3">
              Your Next Chapter Starts Here
            </p>

            <h2 className="font-['Playfair_Display'] font-semibold text-2xl md:text-4xl text-white leading-tight max-w-3xl mx-auto">
              Ready to Discover Your Next Favourite Book?
            </h2>

            <p className="font-['Lato'] font-normal text-white/75 text-sm md:text-base leading-7 max-w-xl mx-auto mt-4">
              Join the LIBRIVO reading community. Explore books, choose a
              membership, and enjoy a new reading experience.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-6">

              <Link
                to="/memberships"
                className="font-['Lato'] bg-[#D8B66E] text-[#58151D] px-6 py-3 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-white transition"
              >
                Join Membership
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/catalogue"
                className="font-['Lato'] border border-white/60 text-white px-6 py-3 rounded-full text-sm font-normal hover:bg-white hover:text-[#58151D] transition"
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