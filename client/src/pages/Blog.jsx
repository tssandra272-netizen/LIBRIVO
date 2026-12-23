import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Clock,
  CalendarDays,
  Sparkles,
  BookMarked,
} from "lucide-react";

const blogs = [
  {
    id: 1,
    title: "10 Malayalam Novels Every Book Lover Should Read",
    category: "Malayalam Literature",
    description:
      "Discover some of the most beautiful Malayalam novels that every reader should experience.",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
    date: "Dec 10, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "How to Build a Daily Reading Habit",
    category: "Reading Tips",
    description:
      "Learn simple ways to make reading a meaningful part of your everyday routine.",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800",
    date: "Dec 12, 2026",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Best Mystery and Thriller Books to Explore",
    category: "Book Recommendations",
    description:
      "Explore exciting mystery and thriller stories that keep readers curious.",
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800",
    date: "Dec 14, 2026",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Why The Midnight Library Is Worth Reading",
    category: "Book Reviews",
    description:
      "A closer look at a beautiful story about choices, possibilities and life.",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800",
    date: "Dec 16, 2026",
    readTime: "5 min read",
  },
  {
    id: 5,
    title: "Why Reading Is Important for Students",
    category: "Reading Tips",
    description:
      "Understand how reading helps students improve knowledge and creativity.",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800",
    date: "Dec 18, 2026",
    readTime: "4 min read",
  },
  {
    id: 6,
    title: "Exploring the Beauty of Malayalam Literature",
    category: "Malayalam Literature",
    description:
      "Discover the richness of Malayalam literature through its stories and authors.",
    image:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800",
    date: "Dec 20, 2026",
    readTime: "7 min read",
  },
];

const categories = [
  "All Articles",
  "Book Reviews",
  "Reading Tips",
  "Malayalam Literature",
  "Book Recommendations",
];

export default function Blog() {
  const [activeCategory, setActiveCategory] =
    useState("All Articles");

  const filteredBlogs =
    activeCategory === "All Articles"
      ? blogs
      : blogs.filter(
          (blog) => blog.category === activeCategory
        );

  return (
    <div className="min-h-screen bg-[#F8F3E8]">

      {/* HERO */}
      <section className="px-6 lg:px-16 py-20 text-center">

        <p className="text-[#A47B3C] text-xs tracking-[4px] font-semibold mb-5">
          THE LIBRIVO JOURNAL
        </p>

        <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl font-bold text-[#30251F] leading-tight">
          Stories, Ideas &
          <br />
          <span className="text-[#58151D]">
            Reading Inspiration
          </span>
        </h1>

        <p className="text-[#766B60] max-w-2xl mx-auto mt-6 leading-8">
          Explore book recommendations, reading tips and
          literary stories that inspire your reading journey.
        </p>

        <a
          href="#latest-articles"
          className="inline-flex items-center gap-3 mt-8 bg-[#58151D] text-white px-8 py-3 rounded-full hover:bg-[#76232D] transition"
        >
          Explore Articles
          <ArrowRight size={18} />
        </a>

      </section>

      {/* FEATURED STORY */}
      <section className="px-6 lg:px-16 pb-20">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 bg-[#FCFAF5] rounded-2xl overflow-hidden border border-[#DED5C7]">

          <div className="h-[300px] md:h-[430px]">

            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000"
              alt="Reading books"
              className="w-full h-full object-cover"
            />

          </div>

          <div className="p-8 md:p-12">

            <div className="flex items-center gap-2 text-[#A47B3C] text-xs tracking-widest uppercase mb-5">
              <Sparkles size={16} />
              Featured Story
            </div>

            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#30251F] leading-snug">
              The Joy of Reading: Discover a World Through Books
            </h2>

            <p className="text-[#766B60] mt-5 leading-8">
              Books take us to different worlds, introduce us
              to new ideas and help us see life from different
              perspectives. Discover the joy of reading with
              LIBRIVO.
            </p>

            <a
              href="#latest-articles"
              className="inline-flex items-center gap-2 mt-7 text-[#58151D] font-semibold hover:gap-4 transition-all"
            >
              Discover More
              <ArrowRight size={18} />
            </a>

          </div>

        </div>

      </section>

      {/* LATEST ARTICLES */}
      <section
        id="latest-articles"
        className="px-6 lg:px-16 py-16 bg-[#F3EDE2]"
      >

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-12">

            <p className="text-[#A47B3C] text-xs tracking-[3px] uppercase font-semibold mb-4">
              Explore Our Journal
            </p>

            <h2 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold text-[#30251F]">
              Latest Articles
            </h2>

            <p className="text-[#766B60] mt-4">
              Stories, reviews and ideas for every book lover.
            </p>

          </div>

          {/* CATEGORY FILTER */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">

            {categories.map((category) => (

              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-3 rounded-full text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-[#58151D] text-white"
                    : "bg-[#FCFAF5] text-[#58151D] border border-[#DED5C7] hover:bg-[#F3EAE4]"
                }`}
              >
                {category}
              </button>

            ))}

          </div>

          <p className="text-sm text-[#766B60] mb-7">
            Showing{" "}
            <span className="font-bold text-[#58151D]">
              {filteredBlogs.length}
            </span>{" "}
            articles
          </p>

          {/* BLOG CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredBlogs.map((blog) => (

              <article
                key={blog.id}
                className="bg-[#FCFAF5] border border-[#DED5C7] rounded-xl overflow-hidden group hover:shadow-xl transition duration-300"
              >

                <div className="h-60 overflow-hidden">

                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                </div>

                <div className="p-6">

                  <p className="text-xs uppercase tracking-widest text-[#A47B3C] font-semibold mb-3">
                    {blog.category}
                  </p>

                  <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#30251F] leading-snug mb-4">
                    {blog.title}
                  </h3>

                  <p className="text-sm text-[#766B60] leading-7 mb-6">
                    {blog.description}
                  </p>

                  <div className="flex items-center justify-between border-t border-[#DED5C7] pt-4">

                    <span className="flex items-center gap-2 text-xs text-[#766B60]">
                      <CalendarDays size={15} />
                      {blog.date}
                    </span>

                    <span className="flex items-center gap-2 text-xs text-[#766B60]">
                      <Clock size={15} />
                      {blog.readTime}
                    </span>

                  </div>

                  <Link
                    to={`/blog/${blog.id}`}
                    className="mt-6 flex items-center gap-2 text-[#58151D] font-bold text-sm hover:gap-4 transition-all"
                  >
                    Read Article
                    <ArrowRight size={17} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* BOTTOM CTA */}
      <section className="px-6 lg:px-16 py-20">

        <div className="max-w-5xl mx-auto bg-[#58151D] rounded-2xl px-8 py-14 md:px-16 text-center">

          <BookMarked
            size={38}
            className="text-[#D8B66E] mx-auto mb-5"
          />

          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-white">
            Your Next Great Read Awaits
          </h2>

          <p className="text-[#E8D8C8] mt-5 max-w-xl mx-auto leading-7">
            Explore our collection of books and discover
            stories that stay with you forever.
          </p>

          <Link
            to="/catalogue"
            className="inline-flex items-center gap-3 mt-8 bg-[#D8B66E] text-[#30251F] px-8 py-3 rounded-full font-bold hover:bg-[#E8C982] transition"
          >
            Explore Books
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </div>
  );
}