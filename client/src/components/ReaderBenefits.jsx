const testimonials = [
  {
    quote:
      "Getting books delivered and picked up from my doorstep saves both time and money. I can explore more authors every month without buying up unread hardcovers.",
    name: "Pranav G.",
    role: "IT Professional · Standard Plan",
  },
  {
    quote:
      "As a literature student, I need access to academic and classic titles without buying every reference book at retail price. Inspected copies arrive in pristine condition.",
    name: "Priya S.",
    role: "College Student · Basic Plan",
  },
  {
    quote:
      "Publishing books from my own shelf at our local reading circle has helped our business and design titles while keeping our contact details private.",
    name: "Amit J.",
    role: "Book Club Organizer · Premium Plan",
  },
];

export default function ReaderBenefits() {
  return (
    <section className="w-full bg-[#F5EFE3] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section Heading */}
        <div className="flex items-end justify-between mb-8">
          <div>

            <p className="font-mono font-normal text-black uppercase tracking-[2px] text-xs">
              Reader Perspectives
            </p>

            <h2 className="font-serif font-bold text-3xl md:text-4xl text-[#1A1A1A] mt-2">
              Loved by Readers & Book Clubs
            </h2>

            <p className="font-mono font-normal text-black text-sm mt-2">
              Illustrative reader scenarios across students, working professionals, and neighborhood book clubs.
            </p>

          </div>

          <span className="hidden md:block font-mono font-normal text-black text-xs uppercase tracking-wider">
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

              <p className="font-serif text-lg md:text-xl font-bold italic leading-8 text-black">
                “{item.quote}”
              </p>

              <div className="mt-6">

                <h3 className="text-base font-semibold text-[#58151D]">
                  {item.name}
                </h3>

                <p className="text-[#766B60] text-xs mt-1">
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