import { useState } from "react";
import { Icon } from "@iconify/react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import desertEmpty from "../../assets/images/desertEmpty.webp";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const content: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.5, staggerChildren: 0.14 } },
};

const titleLetters = "Contact".split("");

const title: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const letter: Variants = {
  hidden: { y: "110%", rotate: 6 },
  show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative h-[70svh] overflow-hidden rounded-br-[56px] bg-linear-to-b from-[#8fa9c7] via-[#d9a870] to-[#a4552b] lg:h-full lg:rounded-br-[128px]">
        <motion.img
          className="h-full w-full object-cover object-center"
          src={desertEmpty}
          alt=""
          fetchPriority="high"
          decoding="async"
          onLoad={() => setLoaded(true)}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={loaded ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 2, ease }}
        />

        <motion.div
          className="absolute inset-0 bg-black/40"
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        <div className="absolute inset-0 ml-6 flex items-center justify-start lg:ml-0 lg:justify-end lg:pr-[16vw]">
          <motion.div
            className="flex flex-col items-start pt-18 text-left text-white"
            variants={content}
            initial="hidden"
            animate={loaded ? "show" : "hidden"}
          >
            <h1
              className="font-andalus flex text-4xl leading-none lg:text-[7vw]"
              aria-label="Contact"
            >
              <motion.span
                className="flex overflow-hidden pb-[0.1em]"
                variants={title}
                aria-hidden="true"
              >
                {titleLetters.map((char, i) => (
                  <motion.span
                    key={`${char}-${i}`}
                    className="inline-block"
                    variants={letter}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
            </h1>

            <motion.p
              className="font-DmSans mt-2 max-w-xs text-[14px] leading-relaxed lg:mt-[1.5vw] lg:max-w-[21vw] lg:text-[1.3vw]"
              variants={fadeUp}
            >
              What are you waiting for? Let's build your Journey together.
            </motion.p>

            <motion.a
              href="#reach"
              aria-label="Go to contact form"
              className="mt-6 lg:mt-[2vw]"
              variants={fadeUp}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.92 }}
            >
              <motion.span
                className="block"
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 1.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
              >
                <Icon
                  icon="ph:arrow-down-light"
                  className="size-12 lg:size-[3.5vw]"
                />
              </motion.span>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
