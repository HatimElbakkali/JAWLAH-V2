import { MotionConfig } from "framer-motion";
import Hero from "../sections/tour/Hero";
import ToursSection from "../sections/tour/ToursSection";
import PackSection from "../sections/tour/PackSection";
import Footer from "../components/layout/Footer";

export default function Tour() {
  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <section className="w-full bg-bg px-4 md:px-8">
        <ToursSection />
        <PackSection />
        <div className="h-20" />
      </section>
      <Footer />
    </MotionConfig>
  );
}
