import { motion, type Variants } from "framer-motion";
import Brand from "../../components/ui/LogoSecondary.tsx";
import { features } from "../../data/Booking.ts";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const maskUp: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.7, ease } },
};

const blurUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease },
  },
};

const iconPop: Variants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -25 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 260, damping: 16 },
  },
};

const featureCard: Variants = {
  hidden: {},
  show: (i: number) => ({
    transition: { staggerChildren: 0.16, delayChildren: (i % 2) * 0.2 },
  }),
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: "some" as const, margin: "0px 0px -80px 0px" },
};

export default function WhySection() {
  return (
    <section className="flex flex-col lg:flex-row mx-4 md:mx-8 gap-0 lg:gap-10 border-b">
      <div className="max-lg:w-full lg:w-250">
        <motion.div {...inView} className="overflow-hidden lg:ml-8 mt-8 lg:mt-0">
          <motion.h1 variants={maskUp} className="section-title">
            Why <Brand />
          </motion.h1>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 my-8 md:my-12 lg:ml-24 gap-y-10 lg:gap-y-17 gap-x-5">
        {features.map((feature, index) => (
          <motion.article
            key={feature.id}
            custom={index}
            variants={featureCard}
            {...inView}
            className="w-full"
          >
            <motion.img
              variants={iconPop}
              whileHover={{ rotate: 8, scale: 1.1 }}
              className="w-14 md:w-16 lg:w-[20%]"
              src={feature.src}
              alt={feature.alt}
              loading="lazy"
            />
            <div className="overflow-hidden mt-1">
              <motion.h2
                variants={maskUp}
                className="font-andalus text-xl md:text-2xl my-1.5"
              >
                {feature.title}
              </motion.h2>
            </div>
            <motion.p
              variants={blurUp}
              className="font-DmSans mt-1 text-base md:text-lg lg:text-xl text-justify lg:mr-28"
            >
              {feature.desc}
            </motion.p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}