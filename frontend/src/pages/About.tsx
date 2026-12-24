import Hero from "../sections/about/Hero.tsx";
import Behind from "../sections/about/Behind.tsx";
import WhySection from "../sections/about/WhySection.tsx";
import Testimonials from "../sections/about/Testimonials.tsx";
import Closing from "../sections/about/Closing.tsx";
import CtaSection from "../sections/about/CtaSection.tsx";
import Footer from "../components/layout/Footer.tsx";

export default function About() {
  return (
    <main className="bg-bg overflow-hidden">
      <div className="h-full max-w-375 mx-auto px-2 md:px-2">
        <Hero />
        <Behind />
        <WhySection />
        <Testimonials />
        <Closing />
      </div>
      <CtaSection />
      <div className="h-10 md:h-20"></div>
      <Footer/>
    </main>
  );
}
