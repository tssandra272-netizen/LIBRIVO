import { Link } from "react-router-dom";
import {
  BookOpen,
  Search,
  Heart,
  Brain,
  Rocket,
  UserRound,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "Fiction",
    description: "Stories that take you somewhere new.",
    icon: BookOpen,
    count: "120+ Books",
  },
  {
    title: "Mystery & Thriller",
    description: "Discover secrets and thrilling stories.",
    icon: Search,
    count: "85+ Books",
  },
  {
    title: "Romance",
    description: "Stories filled with love and emotions.",
    icon: Heart,
    count: "90+ Books",
  },
  {
    title: "Self Development",
    description: "Books to inspire your personal growth.",
    icon: Brain,
    count: "65+ Books",
  },
  {
    title: "Science Fiction",
    description: "Explore imaginative worlds and ideas.",
    icon: Rocket,
    count: "70+ Books",
  },
  {
    title: "Biography",
    description: "Learn from inspiring real-life journeys.",
    icon: UserRound,
    count: "55+ Books",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#F8F3E8] py-20 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <p className="text-[#A47B3C] text-xs uppercase tracking-[3px] mb-3">
              Find Your Next Read
            </p>

            <h2 className="text-3xl md:text-4xl text-[#58151D] font-semibold">
              Browse by Category
            </h2>

            <p className="text-[#766B60] text-sm mt-3">
              Explore books across different genres and interests.
            </p>
          </div>

          <Link
            to="/catalogue"
            className="text-[#58151D] text-sm font-semibold flex items-center gap-2 mt-5 md:mt-0 hover:gap-3 transition-all"
          >
            View All Books <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Link
                to="/catalogue"
                key={index}
                className="group bg-[#FCFAF5] border border-[#DED5C7] rounded-xl p-6 hover:border-[#58151D] hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-full bg-[#F0E7D7] flex items-center justify-center group-hover:bg-[#58151D] transition">
                    <Icon
                      size={22}
                      className="text-[#58151D] group-hover:text-white transition"
                    />
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-[#A99B89] group-hover:text-[#58151D] group-hover:translate-x-1 transition"
                  />
                </div>

                <h3 className="text-lg font-semibold text-[#30251F] mb-2">
                  {category.title}
                </h3>

                <p className="text-sm text-[#766B60] mb-4">
                  {category.description}
                </p>

                <span className="text-xs text-[#A47B3C] font-semibold">
                  {category.count}
                </span>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}