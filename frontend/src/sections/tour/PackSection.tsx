import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { desertAdventurePackage as pack, tourDetails } from "../../data/tour";
import ArrowRight from "../../assets/icons/arrow-right.png";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, ease } },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08, clipPath: "inset(0 0 100% 0 round 16px)" },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0 0 0% 0 round 16px)",
    transition: { duration: 1.2, ease },
  },
};

const details: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const heading: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function PackSection() {
  return (
    <>
      <motion.div
        className="pt-10 text-center md:pt-22"
        variants={heading}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
      >
        <motion.h2
          className="font-andalus text-3xl md:text-[44px]"
          variants={fadeUp}
        >
          Desert Adventure Pack
        </motion.h2>
      </motion.div>
      <motion.div
        className="mx-auto max-w-5xl"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <header className="flex flex-col items-center text-center">
          <motion.span
            className="mt-3 h-0.5 w-full max-w-60 md:max-w-xs origin-center bg-black rounded-2xl"
            aria-hidden="true"
            variants={lineGrow}
          />
          <motion.p
            className="font-andalus mt-4 text-2xl md:text-3xl"
            variants={fadeUp}
          >
            {pack.subtitle}
          </motion.p>
        </header>

        <article className="mt-8 flex flex-col gap-5">
          <motion.div
            variants={imageReveal}
            className="group relative size-50 w-full h-full overflow-hidden rounded-2xl shadow-md transition-shadow duration-500 hover:shadow-2xl md:aspect-auto"
          >
            <img
              src={pack.image}
              alt={pack.title}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          </motion.div>

          <motion.p
            className="font-DmSans text-sm md:text-xl"
            variants={fadeUp}
          >
            {pack.description}
          </motion.p>

          <motion.ul
            className="font-DmSans flex flex-col gap-3 text-xs md:text-sm"
            variants={details}
          >
            {tourDetails.map(({ icon, key }) => (
              <motion.li
                key={key}
                variants={fadeUp}
                className="flex items-center gap-3"
              >
                <img
                  src={icon}
                  alt=""
                  aria-hidden="true"
                  className="size-7 shrink-0 object-contain"
                />
                <span className="font-DmSans font-normal text-[16px]">
                  {pack[key]}
                </span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.div
            variants={fadeUp}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            className="w-fit mx-auto"
          >
            <Link
              to={`/booking/${pack.slug}`}
              className="flex justify-center items-center font-andalus mt-2 gap-1 rounded-lg bg-brown px-2.5 py-1.25 text-md text-gold"
            >
              Book Now <img className="size-6" src={ArrowRight} alt="" />
            </Link>
          </motion.div>
        </article>
      </motion.div>
    </>
  );
}
