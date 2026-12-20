import Hero from "../sections/booking/Hero.tsx";
import BehindSection from "../sections/booking/BehindSection.tsx";
import WhySection from "../sections/booking/WhySection.tsx";
import Testimonials from "../sections/booking/Testimonials.tsx";
import Closing from "../sections/booking/Closing.tsx";
import CtaSection from "../sections/booking/CtaSection.tsx";

export default function About() {
  return (
    <main className="bg-bg">
      <div className="h-full max-w-375 px-2 md:px-2  overflow-hidden">
        <Hero />
        <BehindSection />
        <WhySection />
        <Testimonials />
        <Closing />
      </div>
      <CtaSection />
      <div className="h-10 md:h-20"></div>
    </main>
  );
}
