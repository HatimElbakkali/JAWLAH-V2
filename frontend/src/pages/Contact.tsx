import Hero from "../sections/contact/Hero";
import ReachSection from "../sections/contact/ReachSection";
import MessageUS from "../sections/contact/MessageUS";
import Footer from "../components/layout/Footer";

export default function Contact() {
  return (
    <main className="h-full bg-bg">
      <div className="lg:h-svh">
      <Hero />
      </div>
      <ReachSection />
      <MessageUS />
      <Footer />
    </main>
  );
}
