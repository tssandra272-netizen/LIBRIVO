import CommunitySection from "../components/CommunitySection";

export default function About() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-20">

        <p className="text-oxblood uppercase text-xs">
          About LIBRIVO
        </p>

        <h1 className="font-display text-5xl mt-4">
          Making Reading Accessible to Everyone
        </h1>

        <p className="text-muted mt-6 max-w-2xl leading-8">
          LIBRIVO is an online book rental and membership
          management platform. Our goal is to make books
          accessible through affordable memberships,
          doorstep delivery and community book sharing.
        </p>

      </section>

      <CommunitySection />
    </>
  );
}