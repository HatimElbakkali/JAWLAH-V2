import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { tours, tourDetails } from "../../data/tour";
import ArrowRight from "../../assets/icons/arrow-right.png";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const card: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 1.08, clipPath: "inset(0 0 100% 0 round 16px)" },
  show: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0 0 0% 0 round 16px)",
    transition: { duration: 1.1, ease },
  },
};

const textBlock: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const heading: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function ToursSection() {
  return (
    <>
      <motion.div
        className="py-10 text-center md:py-22"
        variants={heading}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
      >
        <h2 id="slide" className="font-andalus text-3xl md:text-[44px]">
          Desert Adventure Activities
        </h2>
      </motion.div>
      <div className="mx-4 lg:mx-auto flex max-w-5xl flex-col gap-12 lg:gap-16">
        {tours.map((tour) => (
          <motion.article
            key={tour.id}
            className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-10"
            variants={card}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.div
              variants={imageReveal}
              className="group relative w-full overflow-hidden rounded-2xl shadow-md transition-shadow duration-500 hover:shadow-2xl lg:w-[60%]"
            >
              <img
                src={tour.image}
                alt={tour.title}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
            </motion.div>

            <motion.div
              className="flex flex-col gap-3 lg:gap-2 lg:w-1/2"
              variants={textBlock}
            >
              <motion.h3
                className="font-andalus flex items-center gap-2 text-[28px] md:text-3xl"
                variants={fadeUp}
              >
                {tour.title}
                <img
                  src={tour.icon}
                  alt=""
                  aria-hidden="true"
                  className="size-9.5 object-contain"
                />
              </motion.h3>

              <motion.p
                className="font-DmSans text-lg md:text-xl"
                variants={fadeUp}
              >
                {tour.description}
              </motion.p>

              <ul className="font-DmSans flex flex-col gap-3 text-xs md:text-sm">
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
                      {tour[key]}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                variants={fadeUp}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="w-fit mx-auto md:mx-0"
              >
                <Link
                  to={`/booking/${tour.slug}`}
                  className="flex justify-center items-center font-andalus mt-2 gap-1 rounded-lg bg-brown px-2.5 py-1.25 text-md text-gold"
                >
                  Book Now <img className="size-6" src={ArrowRight} alt="" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.article>
        ))}
      </div>
    </>
  );
}
