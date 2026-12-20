import { motion, type Variants } from "framer-motion";
import camelRest from "../../assets/images/camel-rest.webp";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const TEXT =
  "In a world that turns people into numbers, we combine technology with tradition to deliver personalized camel rides and unforgettable desert moments.";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.3 } },
};

const words: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const word: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease } },
};

const curtainUp: Variants = {
  hidden: { clipPath: "inset(100% 0 0 0)", scale: 1.15 },
  show: {
    clipPath: "inset(0% 0 0 0)",
    scale: 1,
    transition: { duration: 1.3, ease },
  },
};

export default function Closing() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: "some", margin: "0px 0px -80px 0px" }}
      className="flex flex-col lg:flex-row items-center mx-4 md:mx-8 mt-8 lg:mt-4 gap-8 lg:gap-0"
    >
      <motion.h1
        variants={words}
        aria-label={TEXT}
        className="font-andalus text-4xl md:text-5xl lg:text-6xl mx-0 md:mx-8 lg:mx-30 text-center lg:flex-1"
      >
        {TEXT.split(" ").map((w) => (
          <span
            key={w}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-1"
          >
            <motion.span variants={word} className="inline-block">
              {w}
              {"\u00A0"}
            </motion.span>
          </span>
        ))}
      </motion.h1>

      <motion.img
        variants={curtainUp}
        className="w-full md:w-[70%] lg:w-[38%] lg:shrink-0 rounded-r-[64px] md:rounded-r-[96px] lg:rounded-r-[128px]"
        src={camelRest}
        alt="Camel resting"
        loading="lazy"
      />
    </motion.section>
  );
}