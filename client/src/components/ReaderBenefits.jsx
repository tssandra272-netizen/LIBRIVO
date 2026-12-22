const testimonials = [
  {
    quote:
      "Getting books delivered and picked up from my doorstep saves both time and money. I can explore more authors every month without buying up unread hardcovers.",
    name: "Pranav G.",
    role: "Regular Reader",
  },
  {
    quote:
      "As a literature student, I need access to academic and classic titles without buying every reference book at retail price. Inspected copies arrive in pristine condition.",
    name: "Priya S.",
    role: "College Student",
  },
  {
    quote:
      "Publishing books from my own shelf at our local reading circle has helped our business and design titles while keeping our contact details private.",
    name: "Amit J.",
    role: "Book Contributor",
  },
];

export default function ReaderBenefits() {
  return (
    <section className="w-full bg-[#F5EFE3] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section Heading */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[#8B6536] uppercase tracking-[2px] text-[10px]">
              Reader Perspectives
            </p>

            <h2 className="font-display text-2xl md:text-3xl text-[#30251F] mt-2">
              Loved by Readers & Book Clubs
            </h2>

            <p className="text-[#766B60] text-xs mt-2">
              Experiences from our reading community.
            </p>
          </div>

          <span className="hidden md:block text-[#8B6536] text-[10px] uppercase tracking-wider">
            Sample Reader Stories →
          </span>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="border-t border-[#CDBD9F] pt-5"
            >
              <p className="font-display text-base md:text-lg italic leading-7 text-[#30251F]">
                “{item.quote}”
              </p>

              <div className="mt-6">
                <h3 className="text-sm font-semibold text-[#58151D]">
                  {item.name}
                </h3>

                <p className="text-[#766B60] text-[10px] mt-1">
                  {item.role}
                </p>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}