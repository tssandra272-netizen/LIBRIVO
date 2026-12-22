import MembershipPlans from "../components/MembershipPlans";

export default function Memberships() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-6 pt-16">
        <h1 className="font-display text-5xl">
          Our Memberships
        </h1>

        <p className="text-muted mt-4">
          Choose the perfect plan for your reading journey.
        </p>
      </div>

      <MembershipPlans />
    </>
  );
}