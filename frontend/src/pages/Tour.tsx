import { useState } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import DesertView from "../assets/images/Desert.webp";
import arrowDown from "../assets/icons/arrow-down.png";
import { tourActivities, duplicatedTickerFeatures } from "../data/tour";
import ToursSection from "../sections/tour/ToursSection";
import PackSection from "../sections/tour/PackSection";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const content: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 0.5, staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const titleWords = "Desert Adventure Journey".split(" ");

const wordReveal: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 1.1, ease } },
};

const tags: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const tag: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease },
  },
};

const heading: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, ease } },
};

export default function Tour() {
  const [loaded, setLoaded] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative h-svh overflow-hidden bg-linear-to-b from-[#9fb8d6] via-[#a45f3f] to-[#813411]">
        <motion.img
          className="absolute inset-0 h-full w-full object-cover object-center"
          src={DesertView}
          alt=""
          fetchPriority="high"
          decoding="async"
          onLoad={() => setLoaded(true)}
          initial={{ scale: 1.15, opacity: 0 }}
          animate={loaded ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 2, ease }}
        />

        <motion.div
          className="absolute inset-0 mt-[25svh] flex flex-col items-center justify-start  text-center 2xl:mt-[30svh]"
          variants={content}
          initial="hidden"
          animate={loaded ? "show" : "hidden"}
        >
          <h1 className="flex flex-wrap justify-center gap-x-3 font-andalus text-3xl md:text-5xl text-black xl:text-[52px] 2xl:text-6xl">
            {titleWords.map((word: string) => (
              <span key={word} className="overflow-hidden pb-1">
                <motion.span className="inline-block" variants={wordReveal}>
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="font-DmSans text-[13px] font-medium tracking-tighter text-black md:text-lg xl:text-[18px] 2xl:text-xl"
            variants={fadeUp}
          >
            A magical tour through the sand dunes – minutes of delight
          </motion.p>

          <motion.ul className="mt-1 flex" variants={tags}>
            {tourActivities.map((activity) => (
              <motion.li
                className="flex text-black"
                key={activity.id}
                variants={tag}
              >
                <span className="hero-activity-tag">{activity.title}</span>
                <span className="dot-separator" aria-hidden="true">
                  {activity.separator}
                </span>
              </motion.li>
            ))}
          </motion.ul>

          <motion.a
            href="#slide"
            className="font-DmSans mt-3 flex w-28 items-center justify-center rounded-[10px] border border-black/60 py-0.75 text-[13px] font-light text-black"
            variants={fadeUp}
            whileHover={{
              scale: 1.06,
            }}
            whileTap={{ scale: 0.96 }}
          >
            Choose Now
            <motion.img
              className="w-[15%]"
              src={arrowDown}
              alt=""
              aria-hidden="true"
              animate={{ y: [0, 1, 0] }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.a>
        </motion.div>
      </section>
      <div className="w-full overflow-hidden border-y border-white/10 bg-brown py-3.5">
        <div className="flex w-max animate-ticker-move hover:[animation-play-state:paused]">
          {duplicatedTickerFeatures.map((item, i) => (
            <span
              key={`${item.id}-${i}`}
              className="flex shrink-0 items-center px-6 font-andalus text-[14px] tracking-[2px] text-white uppercase after:ml-12 after:text-[0.75rem] after:text-[#af9c55] after:content-['✦']"
            >
              {item.text}
            </span>
          ))}
        </div>
      </div>

      <section className="w-full bg-bg px-4 md:px-8">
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
        <ToursSection />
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
        <PackSection />
        <div className="h-20"/>
      </section>
    </MotionConfig>
  );
}
