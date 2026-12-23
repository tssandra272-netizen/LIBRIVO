import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Sparkles, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Basic",
    monthlyPrice: 79,
    badge: "Casual Reader",
    description: "A simple start to your reading journey.",
    features: [
      "1 small / medium book",
      "Rental duration based on membership",
      "Pickup and return options",
    ],
  },
  {
    name: "Standard",
    monthlyPrice: 149,
    badge: "Most Popular",
    description: "Perfect for regular book lovers.",
    features: [
      "2 small / medium books",
      "Rental duration based on membership",
      "Priority reservation",
    ],
    popular: true,
  },
  {
    name: "Premium",
    monthlyPrice: 249,
    badge: "Book Lover",
    description: "For readers who love exploring more.",
    features: [
      "4 books at a time",
      "Rental duration based on membership",
      "Priority delivery",
    ],
  },
];

export default function MembershipPlans() {
  const [duration, setDuration] = useState(3);

  return (
    <section
      id="plans"
      className="w-full bg-[#F8F3E8] py-16 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">

          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-px bg-[#A47B3C]" />

            <p className="font-['Lato'] text-[#A47B3C] text-xs uppercase tracking-[3px] font-semibold">
              LIBRIVO MEMBERSHIP
            </p>

            <span className="w-10 h-px bg-[#A47B3C]" />
          </div>

          <h2 className="font-['Playfair_Display'] font-bold text-4xl md:text-5xl text-[#30251F] leading-tight">
            Our{" "}
            <span className="text-[#58151D] italic">
              Membership
            </span>
          </h2>

          <p className="font-['Lato'] text-sm md:text-base text-[#766B60] mt-5 leading-7">
            Choose the membership that fits your reading lifestyle.
            Enjoy more books, flexible rentals and a better reading
            experience with LIBRIVO.
          </p>

        </div>

        {/* Duration Selection */}
        <div className="flex flex-col items-center mb-14">

          <p className="font-['Lato'] text-sm font-bold text-[#30251F] mb-4">
            Choose Your Membership Duration
          </p>

          <div className="inline-flex items-center gap-2 bg-white border border-[#DED5C7] rounded-full p-2 shadow-sm">

            <button
              onClick={() => setDuration(3)}
              className={`font-['Lato'] px-7 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                duration === 3
                  ? "bg-[#58151D] text-white shadow-md"
                  : "text-[#766B60] hover:bg-[#F3EDE2]"
              }`}
            >
              3 Months
            </button>

            <button
              onClick={() => setDuration(6)}
              className={`font-['Lato'] px-7 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                duration === 6
                  ? "bg-[#58151D] text-white shadow-md"
                  : "text-[#766B60] hover:bg-[#F3EDE2]"
              }`}
            >
              6 Months
            </button>

          </div>

          <p className="font-['Lato'] text-xs text-[#766B60] mt-3">
            Select a duration to view the membership price.
          </p>

        </div>

        {/* Membership Cards */}
        <div className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-5 pb-8 items-stretch md:grid md:grid-cols-3 md:gap-7 md:overflow-visible md:pb-0">

          {plans.map((plan) => {

            const totalPrice = plan.monthlyPrice * duration;

            return (
              <div
                key={plan.name}
                className={`relative min-w-[85%] sm:min-w-[70%] md:min-w-0 snap-center rounded-2xl border p-7 md:p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 ${
                  plan.popular
                    ? "bg-[#58151D] text-white border-[#58151D] shadow-xl md:scale-[1.03]"
                    : "bg-white text-[#30251F] border-[#DED5C7] hover:shadow-xl"
                }`}
              >

                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="flex items-center gap-2 bg-[#D8B66E] text-[#351015] px-5 py-2 rounded-full text-xs font-bold shadow-md whitespace-nowrap">
                      <Sparkles size={14} />
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan Name */}
                <div className="flex items-center justify-between gap-2 mt-2">

                  <h3 className="font-['Playfair_Display'] font-bold text-2xl">
                    {plan.name}
                  </h3>

                  {!plan.popular && (
                    <span className="font-['Lato'] text-[10px] uppercase tracking-wider rounded-full px-3 py-2 bg-[#F3EDE2] text-[#766B60]">
                      {plan.badge}
                    </span>
                  )}

                </div>

                {/* Description */}
                <p
                  className={`font-['Lato'] text-sm mt-4 leading-6 ${
                    plan.popular ? "text-white/70" : "text-[#766B60]"
                  }`}
                >
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mt-7">

                  <span className="font-['Playfair_Display'] font-bold text-4xl">
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </span>

                  <p
                    className={`font-['Lato'] text-sm mt-2 ${
                      plan.popular ? "text-white/70" : "text-[#766B60]"
                    }`}
                  >
                    For {duration} months
                  </p>

                  <p
                    className={`font-['Lato'] text-xs mt-1 ${
                      plan.popular ? "text-[#D8B66E]" : "text-[#A47B3C]"
                    }`}
                  >
                    ₹{plan.monthlyPrice} per month
                  </p>

                </div>

                {/* Divider */}
                <div
                  className={`border-t my-7 ${
                    plan.popular
                      ? "border-white/20"
                      : "border-[#DED5C7]"
                  }`}
                />

                {/* Features Heading */}
                <p
                  className={`font-['Lato'] text-xs uppercase tracking-wider font-bold mb-5 ${
                    plan.popular ? "text-[#D8B66E]" : "text-[#A47B3C]"
                  }`}
                >
                  What's Included
                </p>

                {/* Features */}
                <ul className="space-y-5 mb-9">

                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="font-['Lato'] flex items-start gap-3 text-sm"
                    >

                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          plan.popular
                            ? "bg-[#D8B66E]/20"
                            : "bg-[#F3EDE2]"
                        }`}
                      >
                        <Check
                          size={13}
                          strokeWidth={2.5}
                          className={
                            plan.popular
                              ? "text-[#D8B66E]"
                              : "text-[#7A3035]"
                          }
                        />
                      </span>

                      <span>{feature}</span>

                    </li>
                  ))}

                </ul>

                {/* Button */}
                <Link
                  to="/contact"
                  className={`font-['Lato'] mt-auto flex items-center justify-center gap-2 rounded-full py-4 text-sm font-bold transition-all duration-300 ${
                    plan.popular
                      ? "bg-[#D8B66E] text-[#351015] hover:bg-[#E5C989]"
                      : "bg-[#58151D] text-white hover:bg-[#76232D]"
                  }`}
                >
                  Choose {plan.name}
                  <ArrowRight size={17} />
                </Link>

              </div>
            );
          })}

        </div>

        {/* Bottom Note */}
        <p className="font-['Lato'] text-center text-sm text-[#766B60] mt-10">
          Start your reading journey with LIBRIVO today.
        </p>

      </div>
    </section>
  );
}