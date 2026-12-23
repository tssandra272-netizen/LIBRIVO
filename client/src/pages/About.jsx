import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import CommunitySection from "../components/CommunitySection";

import {
  BookOpen,
  Heart,
  Truck,
  Users,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const highlights = [
  {
    icon: BookOpen,
    title: "A World of Books",
    description:
      "Explore a wide collection of books across different genres and languages.",
  },
  {
    icon: Heart,
    title: "Affordable Reading",
    description:
      "Enjoy your favourite books through flexible and affordable memberships.",
  },
  {
    icon: Truck,
    title: "Doorstep Delivery",
    description:
      "Get your selected books delivered conveniently to your doorstep.",
  },
  {
    icon: Users,
    title: "Reading Community",
    description:
      "Share books, discover new stories and connect with fellow readers.",
  },
];

const carouselImages = [
  "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600",
  "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1600",
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1600",
];

export default function About() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % carouselImages.length);
  };

  const prevImage = () => {
    setCurrentImage(
      (prev) =>
        (prev - 1 + carouselImages.length) % carouselImages.length
    );
  };

  return (
    <>
      {/* Full Background Image Carousel */}
      <section className="relative min-h-[650px] lg:min-h-[700px] flex items-center overflow-hidden">

        {/* Background Images */}
        {carouselImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              currentImage === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/65"></div>

        {/* Content */}
        <div className="relative z-10 w-full px-6 lg:px-10 py-20">
          <div className="max-w-7xl mx-auto">

            <div className="max-w-3xl">

              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-[1px] bg-[#D8B66E]"></span>

                <p className="font-['Lato'] text-[#D8B66E] text-xs uppercase tracking-[3px] font-semibold">
                  About LIBRIVO
                </p>
              </div>

              <h1 className="font-['Playfair_Display'] text-4xl sm:text-5xl lg:text-7xl font-semibold text-white leading-tight">
                Making Reading
                <span className="block italic text-[#E2C58A] mt-2">
                  Accessible to Everyone.
                </span>
              </h1>

              <p className="font-['Lato'] text-white/85 text-base md:text-lg leading-8 mt-7 max-w-2xl">
                LIBRIVO is an online book rental and membership
                management platform. Our goal is to make books
                accessible through affordable memberships,
                doorstep delivery and community book sharing.
              </p>

              <p className="font-['Lato'] text-white/85 text-base md:text-lg leading-8 mt-4 max-w-2xl">
                We believe every reader deserves access to wonderful
                stories without the need to purchase every book.
                Discover, read and share your favourite books with LIBRIVO.
              </p>

              <Link
                to="/catalogue"
                className="font-['Lato'] inline-flex items-center gap-3 mt-9 bg-[#58151D] text-white px-8 py-4 rounded-full text-sm font-semibold hover:bg-[#76232D] transition-all duration-300"
              >
                Explore Our Collection
                <ArrowRight size={17} />
              </Link>

            </div>
          </div>
        </div>

        {/* Previous Button */}
        <button
          onClick={prevImage}
          aria-label="Previous background image"
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[#58151D] transition"
        >
          <ChevronLeft size={25} />
        </button>

        {/* Next Button */}
        <button
          onClick={nextImage}
          aria-label="Next background image"
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[#58151D] transition"
        >
          <ChevronRight size={25} />
        </button>

        {/* Carousel Dots */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-3">
          {carouselImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImage(index)}
              aria-label={`Show background ${index + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                currentImage === index
                  ? "w-9 bg-[#D8B66E]"
                  : "w-2.5 bg-white/60"
              }`}
            />
          ))}
        </div>

      </section>

      {/* Our Purpose Section */}
      <section className="bg-[#58151D] px-6 lg:px-10 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-12">

            <p className="font-['Lato'] text-[#D8B66E] text-xs uppercase tracking-[3px] font-semibold">
              What Makes Us Different
            </p>

            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-semibold text-white mt-3">
              More Than Just a Library
            </h2>

            <p className="font-['Lato'] text-white/70 text-sm md:text-base leading-7 mt-4">
              We bring books and readers together through a
              convenient and community-driven reading experience.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/15 rounded-xl p-6 hover:bg-white/10 hover:border-[#D8B66E]/60 transition-all duration-300"
                >

                  <div className="w-12 h-12 rounded-full bg-[#D8B66E]/15 flex items-center justify-center mb-5">
                    <Icon
                      size={23}
                      strokeWidth={1.6}
                      className="text-[#D8B66E]"
                    />
                  </div>

                  <h3 className="font-['Playfair_Display'] text-xl font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="font-['Lato'] text-white/65 text-sm leading-7 mt-3">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Community Section */}
      <CommunitySection />
    </>
  );
}
