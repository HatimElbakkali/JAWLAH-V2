import { useState } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import desertImage from "../assets/images/desertDunes.png";
import { Link } from "react-router-dom";
const MotionLink = motion.create(Link);

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const labelClass =
  "font-DmSans text-[clamp(0.85rem,0.95vw,1.05rem)] font-medium text-black";

const inputClass =
  "font-DmSans w-full rounded-lg border border-black/50 bg-transparent px-4 py-[clamp(0.5rem,1.3svh,0.85rem)] text-[clamp(0.85rem,0.95vw,1rem)] text-black outline-none transition-colors duration-300 placeholder:text-black/60 focus:border-brown focus:bg-white/10";

const content: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.5, staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const titleReveal: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1, ease } },
};

const imageReveal: Variants = {
  hidden: { clipPath: "inset(0 100% 0 0)" },
  show: { clipPath: "inset(0 0% 0 0)", transition: { duration: 1.4, ease } },
};

export default function TrackBooking() {
  const [loaded, setLoaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <main className="grid min-h-svh grid-cols-1 bg-[#b2ae86] lg:h-svh lg:grid-cols-[38%_1fr] lg:overflow-hidden">
        {/* Image: wrapper ma kayt9ssch, clip-path 3la child */}
        <motion.div
          className="h-52 overflow-hidden rounded-b-3xl sm:h-64 lg:h-full lg:rounded-b-none lg:rounded-r-4xl"
          initial="hidden"
          animate={loaded ? "show" : "hidden"}
        >
          <motion.div className="h-full w-full" variants={imageReveal}>
            <motion.img
              src={desertImage}
              alt=""
              className="h-full w-full object-cover object-center"
              fetchPriority="high"
              decoding="async"
              onLoad={() => setLoaded(true)}
              initial={{ scale: 1.2 }}
              animate={loaded ? { scale: 1 } : {}}
              transition={{ duration: 2, ease }}
            />
          </motion.div>
        </motion.div>

        {/* Content */}
        <section className="flex flex-col items-center justify-center px-6 py-8 lg:px-[4vw] lg:py-[3svh]">
          <motion.div
            className="flex w-full max-w-xl flex-col items-center text-center"
            variants={content}
            initial="hidden"
            animate={loaded ? "show" : "hidden"}
          >
            <h1 className="font-andalus overflow-hidden pb-1 text-[clamp(1.75rem,3.4vw,3.25rem)] leading-tight">
              <motion.span className="inline-block" variants={titleReveal}>
                Track Your Booking
              </motion.span>
            </h1>

            <motion.p
              className="font-DmSans text-[clamp(0.8rem,0.95vw,1.05rem)] text-black"
              variants={fadeUp}
            >
              Find your booking details in seconds
            </motion.p>

            <motion.form
              method="post"
              className="mt-[clamp(1.25rem,4svh,2.5rem)] flex w-full max-w-sm flex-col gap-[clamp(0.9rem,2.2svh,1.5rem)] text-left"
              variants={content}
            >
              <motion.div className="flex flex-col gap-1.5" variants={fadeUp}>
                <label htmlFor="reference" className={labelClass}>
                  Booking Reference
                </label>
                <input
                  id="reference"
                  name="reference"
                  type="text"
                  placeholder="Enter your Booking Reference"
                  autoComplete="off"
                  className={inputClass}
                />
              </motion.div>

              <motion.div className="flex flex-col gap-1.5" variants={fadeUp}>
                <label htmlFor="email" className={labelClass}>
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  autoComplete="email"
                  className={inputClass}
                />
              </motion.div>
              <MotionLink
                to={"/bookingTicket"}
                type="submit"
                className="font-DmSans mx-auto mt-1 w-full rounded-full bg-brown px-8 py-[clamp(0.5rem,1.2svh,0.8rem)] text-[clamp(0.8rem,0.9vw,1rem)] font-medium tracking-wide text-gold sm:w-auto"
                variants={fadeUp}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                Find My Booking
              </MotionLink>
            </motion.form>
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}
