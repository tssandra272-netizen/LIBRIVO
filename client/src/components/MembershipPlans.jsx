import { Link } from "react-router-dom";
import { Check } from "lucide-react";

const plans = [
{
name: "Basic",
price: "₹99",
period: "/month",
badge: "Casual Reader",
description: "A simple start to your reading journey.",
features: [
"1 small / medium book",
"30-day rental duration",
"Pickup and return options",
],
},
{
name: "Standard",
price: "₹199",
period: "/month",
badge: "Most Popular",
description: "Perfect for regular book lovers.",
features: [
"2 small / medium books",
"15-day rental duration",
"Priority reservation",
],
popular: true,
},
{
name: "Premium",
price: "₹299",
period: "/month",
badge: "Book Lover",
description: "For readers who love exploring more.",
features: [
"4 books at a time",
"30-day rental duration",
"Priority delivery",
],
},
];

export default function MembershipPlans() {
return (
<section    id="plans"    className="w-full bg-[#F8F3E8] py-12 md\:py-16"  >
<div className="max-w-7xl mx-auto px-6 lg\:px-10">


    <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-8">
      <div>
        <p className="text-[#7A3035] text-[10px] uppercase tracking-[2px]">
          Membership Plans
        </p>

        <h2 className="font-display text-3xl mt-2 text-[#30251F]">
          Membership Plans
        </h2>

        <p className="text-sm text-[#766B60] mt-2">
          Choose a plan that suits your reading lifestyle.
        </p>
      </div>

      <p className="text-xs text-[#766B60] mt-3 md:mt-0">
        Find your perfect plan →
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`rounded-xl border p-5 md:p-6 flex flex-col transition ${
            plan.popular
              ? "bg-[#58151D] text-white border-[#58151D] shadow-lg"
              : "bg-white text-[#30251F] border-[#DED5C7]"
          }`}
        >

          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-xl">
              {plan.name}
            </h3>

            <span
              className={`text-[10px] rounded-full px-3 py-1 ${
                plan.popular
                  ? "bg-[#D8B66E] text-[#351015]"
                  : "bg-[#F3EDE2] text-[#766B60]"
              }`}
            >
              {plan.badge}
            </span>
          </div>

          <p
            className={`text-xs mt-3 ${
              plan.popular ? "text-white/70" : "text-[#766B60]"
            }`}
          >
            {plan.description}
          </p>

          <div className="mt-5">
            <span className="font-display text-3xl">
              {plan.price}
            </span>

            <span
              className={`text-xs ${
                plan.popular ? "text-white/70" : "text-[#766B60]"
              }`}
            >
              {plan.period}
            </span>
          </div>

          <div
            className={`border-t my-5 ${
              plan.popular ? "border-white/20" : "border-[#DED5C7]"
            }`}
          />

          <ul className="space-y-3 mb-7">
            {plan.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-xs"
              >
                <Check
                  size={14}
                  className={
                    plan.popular
                      ? "text-[#D8B66E] shrink-0"
                      : "text-[#7A3035] shrink-0"
                  }
                />

                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/contact"
            className={`mt-auto text-center rounded-full py-3 text-xs transition ${
              plan.popular
                ? "bg-[#D8B66E] text-[#351015] hover:bg-[#E5C989]"
                : "bg-[#F3EDE2] text-[#351015] hover:bg-[#E9DDC9]"
            }`}
          >
            Choose {plan.name} →
          </Link>

        </div>
      ))}

    </div>
  </div>
</section>


);
}
