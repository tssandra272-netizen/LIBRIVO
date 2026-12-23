import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  BookOpen,
} from "lucide-react";

const articles = {
  1: {
    title: "10 Malayalam Novels Every Book Lover Should Read",
    category: "Malayalam Literature",
    date: "Dec 10, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1000",
    description:
      "Discover some of the most beautiful Malayalam novels that every reader should experience.",
    content: [
      {
        heading: "The Beauty of Malayalam Literature",
        text:
          "Malayalam literature has a rich collection of novels, stories and memorable characters. These books introduce readers to different cultures, emotions and experiences.",
      },
      {
        heading: "Discover New Stories",
        text:
          "Reading Malayalam novels helps us explore different writing styles and understand the beauty of our language. Every story offers something new to learn and enjoy.",
      },
      {
        heading: "Make Reading a Habit",
        text:
          "Choose a book that interests you and spend some time reading every day. Even a few pages can make reading an enjoyable part of your routine.",
      },
    ],
  },

  2: {
    title: "How to Build a Daily Reading Habit",
    category: "Reading Tips",
    date: "Dec 12, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1000",
    description:
      "Learn simple ways to make reading a meaningful part of your everyday routine.",
    content: [
      {
        heading: "Start with Books You Enjoy",
        text:
          "Choose books based on your interests. Reading becomes more enjoyable when you explore topics and stories that genuinely attract you.",
      },
      {
        heading: "Create a Reading Routine",
        text:
          "Set aside a comfortable time for reading. You can read in the morning, during free time or before going to sleep.",
      },
      {
        heading: "Enjoy Every Page",
        text:
          "Do not rush through a book. Take your time, understand the story and enjoy the experience of reading.",
      },
    ],
  },

  3: {
    title: "Best Mystery and Thriller Books to Explore",
    category: "Book Recommendations",
    date: "Dec 14, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=1000",
    description:
      "Explore exciting mystery and thriller stories that keep readers curious.",
    content: [
      {
        heading: "Enter a World of Mystery",
        text:
          "Mystery novels introduce readers to interesting characters, unexpected events and questions that make every chapter exciting.",
      },
      {
        heading: "Why Readers Love Thrillers",
        text:
          "Thriller stories often include suspense and surprising developments. They encourage readers to think about what might happen next.",
      },
      {
        heading: "Find Your Next Book",
        text:
          "Explore different authors and discover stories that match your reading interests.",
      },
    ],
  },

  4: {
    title: "Why The Midnight Library Is Worth Reading",
    category: "Book Reviews",
    date: "Dec 16, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1000",
    description:
      "A closer look at a beautiful story about choices, possibilities and life.",
    content: [
      {
        heading: "About the Story",
        text:
          "The Midnight Library by Matt Haig is a novel that explores choices, possibilities and the different directions life can take.",
      },
      {
        heading: "What Makes It Interesting?",
        text:
          "The story encourages readers to think about their decisions and appreciate the experiences that shape their lives.",
      },
      {
        heading: "Our Reading Impression",
        text:
          "It is an interesting choice for readers who enjoy thoughtful fiction and stories that encourage reflection.",
      },
    ],
  },

  5: {
    title: "Why Reading Is Important for Students",
    category: "Reading Tips",
    date: "Dec 18, 2026",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1000",
    description:
      "Understand how reading helps students improve knowledge and creativity.",
    content: [
      {
        heading: "Improve Your Knowledge",
        text:
          "Books introduce students to new subjects, ideas and information. Reading is a useful way to continue learning outside the classroom.",
      },
      {
        heading: "Develop Communication Skills",
        text:
          "Regular reading introduces students to new vocabulary and different ways of expressing ideas.",
      },
      {
        heading: "Encourage Creativity",
        text:
          "Stories and novels help readers imagine different places, characters and situations.",
      },
    ],
  },

  6: {
    title: "Exploring the Beauty of Malayalam Literature",
    category: "Malayalam Literature",
    date: "Dec 20, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=1000",
    description:
      "Discover the richness of Malayalam literature through its stories and authors.",
    content: [
      {
        heading: "A Rich Literary Tradition",
        text:
          "Malayalam literature includes a wide variety of novels, poems, short stories and other creative works.",
      },
      {
        heading: "Stories That Connect Us",
        text:
          "Malayalam writers explore everyday life, relationships, society and different human experiences through their works.",
      },
      {
        heading: "Explore More Books",
        text:
          "Reading different Malayalam authors is a wonderful way to discover new stories and appreciate our language.",
      },
    ],
  },
};

export default function BlogDetails() {
  const { id } = useParams();

  const blog = articles[id];

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#F8F3E8] flex flex-col items-center justify-center">

        <h1 className="text-3xl font-bold text-[#58151D]">
          Article Not Found
        </h1>

        <Link
          to="/blog"
          className="mt-6 bg-[#58151D] text-white px-6 py-3 rounded-full"
        >
          Back to Blog
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F3E8]">

      {/* ARTICLE HEADER */}
      <section className="px-6 lg:px-20 pt-12 pb-10">

        <div className="max-w-5xl mx-auto">

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#58151D] font-semibold text-sm hover:gap-3 transition-all"
          >
            <ArrowLeft size={18} />
            Back to Blog
          </Link>

          <p className="text-[#A47B3C] uppercase tracking-widest text-xs font-bold mt-10 mb-5">
            {blog.category}
          </p>

          <h1 className="font-['Playfair_Display'] text-3xl md:text-5xl font-bold text-[#30251F] leading-tight">
            {blog.title}
          </h1>

          <p className="text-[#766B60] text-base md:text-lg mt-6 leading-8">
            {blog.description}
          </p>

          <div className="flex flex-wrap gap-6 mt-7 text-sm text-[#766B60]">

            <span className="flex items-center gap-2">
              <CalendarDays size={16} />
              {blog.date}
            </span>

            <span className="flex items-center gap-2">
              <Clock size={16} />
              {blog.readTime}
            </span>

          </div>

        </div>

      </section>

      {/* ARTICLE IMAGE */}
      <section className="px-6 lg:px-20">

        <div className="max-w-5xl mx-auto h-[280px] md:h-[480px] rounded-2xl overflow-hidden">

          <img
            src={blog.image}
            alt={blog.title}
            className="w-full h-full object-cover"
          />

        </div>

      </section>

      {/* ARTICLE CONTENT */}
      <section className="px-6 lg:px-20 py-16">

        <div className="max-w-3xl mx-auto bg-[#FCFAF5] border border-[#DED5C7] rounded-2xl p-7 md:p-12">

          <div className="flex items-center gap-3 mb-10">

            <BookOpen
              size={25}
              className="text-[#A47B3C]"
            />

            <p className="text-sm font-bold uppercase tracking-widest text-[#58151D]">
              LIBRIVO Journal
            </p>

          </div>

          {blog.content.map((section, index) => (

            <div key={index} className="mb-10">

              <h2 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#30251F] mb-4">
                {section.heading}
              </h2>

              <p className="text-[#766B60] leading-8 text-base">
                {section.text}
              </p>

            </div>

          ))}

          <div className="border-t border-[#DED5C7] pt-8 mt-10">

            <Link
              to="/catalogue"
              className="inline-flex items-center gap-3 bg-[#58151D] text-white px-7 py-3 rounded-full hover:bg-[#76232D] transition"
            >
              Explore Books
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </section>

      {/* BACK TO BLOG */}
      <div className="text-center pb-16">

        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-[#58151D] font-bold hover:gap-4 transition-all"
        >
          <ArrowLeft size={18} />
          Back to All Articles
        </Link>

      </div>

    </div>
  );
}