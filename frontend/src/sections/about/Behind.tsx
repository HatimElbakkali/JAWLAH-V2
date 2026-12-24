import { motion, type Variants } from "framer-motion";
import Brand from "../../components/ui/LogoSecondary.tsx";
import { tourImages } from "../../data/about.ts";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const stagger = (gap = 0.15, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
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

const curtainUp: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)" },
  show: { clipPath: "inset(0% 0 0 0)", transition: { duration: 1.1, ease } },
};

export default function BehindSection() {
  return (
    <motion.section
      id="BehindJawlah"
      variants={stagger(0.25)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3, margin: "0px 0px -80px 0px" }}
      className="flex flex-col lg:flex-row mx-4 md:mx-8 gap-6 lg:gap-10 border-b mt-12 pb-8"
    >
      <div className="behind-content max-lg:w-full">
        <div className="overflow-hidden lg:ml-8 mt-8 lg:mt-0">
          <motion.h1 variants={maskUp} className="section-title">
            Behind <Brand />
          </motion.h1>
        </div>
        <motion.p
          variants={blurUp}
          className="text-justify font-DmSans font-normal text-base md:text-xl lg:ml-8"
        >
          <span className="font-andalus text-2xl md:text-3xl leading-[1.35] text-gold">
            JAWLAH
          </span>
          <span className="dot-accent text-3xl md:text-4xl">.</span> was founded
          in 2025 by a passionate local team dedicated to creating authentic
          desert experiences that respect desert culture and nature. We offer a
          variety of carefully designed activities, including Camel Riding, Quad
          Biking, Sandboarding, and 4x4 Desert Safaris, combining adventure with
          comfort and safety. Our goal is to provide unforgettable moments
          through well-organized experiences, guided by local expertise and a
          deep love for the desert.
        </motion.p>
      </div>

      <motion.div
        variants={stagger(0.2)}
        className="flex flex-col mx-auto lg:flex-row gap-2.5 mt-4 lg:mt-10 max-lg:overflow-x-auto max-lg:pb-6"
      >
        {tourImages.map((tourImage) => (
          <motion.div
            key={tourImage.id}
            variants={stagger(0.2)}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="mx-auto"
          >
            <motion.img
              variants={curtainUp}
              className={tourImage.className}
              src={tourImage.src}
              alt={tourImage.alt}
              loading="lazy"
            />
            <div className="overflow-hidden mt-2">
              <motion.h2
                variants={maskUp}
                className="font-andalus text-center text-3xl"
              >
                {tourImage.title}
              </motion.h2>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}