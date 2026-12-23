import { Link } from "react-router-dom";
import {
  BookOpen,
  Search,
  Heart,
  Brain,
  Rocket,
  UserRound,
  ArrowRight,
  Languages,
  Feather,
  Sparkles,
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
  {
    title: "Malayalam Fiction",
    description: "Explore beautiful stories in Malayalam.",
    icon: Languages,
    count: "40+ Books",
  },
  {
    title: "Malayalam Biography",
    description: "Discover inspiring Malayalam life stories.",
    icon: Feather,
    count: "25+ Books",
  },
  {
    title: "Malayalam Thriller",
    description: "Enjoy suspense and mystery in Malayalam.",
    icon: Sparkles,
    count: "30+ Books",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#F8F3E8] py-16 md:py-20 px-6 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <p className="font-['Lato'] text-[#A47B3C] text-xs font-semibold uppercase tracking-[3px] mb-2">
              Curated Shelves
            </p>

            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#58151D]">
              Browse by Category
            </h2>

            <p className="font-['Lato'] text-[#766B60] text-sm md:text-base mt-3 leading-7 max-w-xl">
              Explore curated and member-contributed shelves across major
              reading interests.
            </p>
          </div>

          <Link
            to="/catalogue"
            className="font-['Lato'] text-[#58151D] text-sm font-semibold flex items-center gap-2 mt-5 md:mt-0 hover:gap-3 transition-all duration-300"
          >
            Explore All Books
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Category Cards */}
        <div className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-5 pb-6 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3">

          {categories.map((category, index) => {
            const Icon = category.icon;

            return (
              <Link
                to={`/catalogue?category=${encodeURIComponent(category.title)}`}
                key={index}
                className="group min-w-[85%] sm:min-w-0 snap-center bg-[#FCFAF5] border border-[#DED5C7] rounded-xl p-6 hover:border-[#58151D] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">

                  <div className="w-12 h-12 rounded-full bg-[#F0E7D7] flex items-center justify-center group-hover:bg-[#58151D] transition-all duration-300">
                    <Icon
                      size={22}
                      strokeWidth={1.7}
                      className="text-[#58151D] group-hover:text-[#D8B66E] transition"
                    />
                  </div>

                  <ArrowRight
                    size={18}
                    className="text-[#A99B89] group-hover:text-[#58151D] group-hover:translate-x-1 transition-all"
                  />
                </div>

                <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#30251F] mb-2 group-hover:text-[#58151D] transition">
                  {category.title}
                </h3>

                <p className="font-['Lato'] text-sm text-[#766B60] mb-4 leading-6">
                  {category.description}
                </p>

                <span className="font-['Lato'] text-xs text-[#A47B3C] font-semibold tracking-wide">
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