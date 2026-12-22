import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FeaturedBooks from "../components/FeaturedBooks";
import HowItWorks from "../components/HowItWorks";
import MembershipPlans from "../components/MembershipPlans";
import CommunitySection from "../components/CommunitySection";
import ReaderBenefits from "../components/ReaderBenefits";
import CallToAction from "../components/CallToAction";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedBooks />
      <HowItWorks />
      <MembershipPlans />
      <CommunitySection />
      <ReaderBenefits />
      <CallToAction />
    </>
  );
}