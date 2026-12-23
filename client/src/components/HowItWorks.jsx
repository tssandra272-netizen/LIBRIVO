import {
  BookOpen,
  Truck,
  BookMarked,
  RefreshCw,
} from "lucide-react";

const features = [
  {
    number: "01",
    title: "Request & Plan",
    description:
      "Activate a membership plan, browse the LIBRIVO catalogue and select your favourite books.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Doorstep Receive",
    description:
      "Every copy is carefully packed and delivered right to your doorstep.",
    icon: Truck,
  },
  {
    number: "03",
    title: "Read at Your Pace",
    description:
      "Enjoy your selected books and read comfortably within your rental period.",
    icon: BookMarked,
  },
  {
    number: "04",
    title: "Return or Share",
    description:
      "Return books easily or contribute your personally owned books to the community.",
    icon: RefreshCw,
  },
];

export default function HowItWorks() {
  return (
    <section className="w-full bg-[#54151D] text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div>
            <p className="font-['Lato'] text-[#D8B66E] text-[10px] uppercase tracking-[2px]">
              The Experience
            </p>

            <h2 className="font-['Playfair_Display'] font-semibold text-3xl md:text-4xl mt-2">
              How LIBRIVO Works
            </h2>

            <p className="font-['Lato'] text-white/70 text-sm mt-3 max-w-xl leading-6">
              Four simple steps to discover, enjoy and share
              your favourite books with our reading community.
            </p>
          </div>

          <span className="font-['Lato'] bg-[#D8B66E] text-[#351015] rounded-full px-5 py-2 text-xs font-medium w-fit">
            Request · Receive · Read · Return
          </span>
        </div>

        {/* Four Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="border-t border-[#D8B66E]/50 pt-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-['Playfair_Display'] text-3xl text-[#D8B66E]">
                    {feature.number}
                  </span>

                  <Icon
                    size={19}
                    strokeWidth={1.5}
                    className="text-[#D8B66E]"
                  />
                </div>

                <h3 className="font-['Playfair_Display'] font-semibold text-lg mt-5">
                  {feature.title}
                </h3>

                <p className="font-['Lato'] text-white/70 text-xs leading-6 mt-3">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}