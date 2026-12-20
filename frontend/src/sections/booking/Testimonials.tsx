import { motion, type Variants } from "framer-motion";
import { testimonials } from "../../data/Booking.ts";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger = (gap = 0.15): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap } },
});

const maskUp: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease } },
};

const blurUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease },
  },
};

const authorIn: Variants = {
  hidden: { opacity: 0, letterSpacing: "0.15em" },
  show: {
    opacity: 1,
    letterSpacing: "0em",
    transition: { duration: 0.9, ease },
  },
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: "some" as const, margin: "0px 0px -80px 0px" },
};

export default function Testimonials() {
  return (
    <section className="flex flex-col lg:flex-row mx-4 md:mx-8 gap-0 lg:gap-50 border-b">
      <div className="max-lg:w-full lg:w-80">
        <motion.div {...inView} className="overflow-hidden lg:ml-8 mt-8 lg:mt-0">
          <motion.h1 variants={maskUp} className="section-title text-5xl">
            What our clients say
          </motion.h1>
        </motion.div>
      </div>

      <div className="flex flex-col my-6 md:my-12 lg:my-16 gap-8">
        {testimonials.map((testimonial) => (
          <motion.article
            key={testimonial.id}
            variants={stagger(0.25)}
            {...inView}
            className="w-full md:max-w-xl lg:max-w-92.5 lg:min-h-56.25"
          >
            <motion.p
              variants={blurUp}
              className="mt-1 font-DmSans text-base md:text-lg lg:text-xl"
            >
              {testimonial.quote}
            </motion.p>
            <motion.h2
              variants={authorIn}
              className="text-gold font-andalus text-lg md:text-xl mt-3"
            >
              ~ {testimonial.author}
            </motion.h2>
          </motion.article>
        ))}
      </div>
    </section>
  );
}