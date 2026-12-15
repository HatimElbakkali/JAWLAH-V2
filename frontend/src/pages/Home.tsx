import groupPeopleCamelsDesert from "../assets/images/group-people-camels-desert.webp";
import Mountain from "../assets/images/Mountain.webp";
import { motion, type Variants, MotionConfig } from "framer-motion";
import NavBar from "../components/NavBar";
import { socialLinks } from "../data/socialLinks.ts";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const socialsContainer: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 1.4, staggerChildren: 0.1 } },
};

const socialItem: Variants = {
  hidden: { opacity: 0, x: -20, scale: 0.8 },
  show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.5, ease } },
};

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <NavBar />
      <main className="relative h-svh overflow-hidden">
        <motion.div
          className="absolute inset-0 origin-bottom"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease }}
        >
          <img
            className="w-full h-full object-cover"
            src={groupPeopleCamelsDesert}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-x-0 bottom-[55svh] lg:bottom-[50svh] flex justify-center px-4 lg:px-8">
            <motion.h1
              className="hero-title"
              initial={{ y: "120%", backgroundPosition: "100% 0%" }}
              animate={{ y: "0%", backgroundPosition: ["100% 0%", "0% 0%"] }}
              transition={{
                y: { duration: 1.4, delay: 0.6, ease },
                backgroundPosition: {
                  duration: 3,
                  delay: 2,
                  ease: "linear",
                  repeat: Infinity,
                  repeatDelay: 2,
                },
              }}
            >
              JAWLAH{""}
              <span
                className="font-amiri-quran text-brand-brown"
                aria-hidden="true"
              >
                .
              </span>
            </motion.h1>
          </div>

          <motion.img
            className="w-full absolute object-cover h-[55svh] bottom-0 object-top"
            src={Mountain}
            alt=""
            fetchPriority="high"
            decoding="async"
            initial={{ y: 45 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.25, ease }}
          />
        </motion.div>

        <div className="absolute bottom-0 left-0 flex justify-center w-full mb-16">
          <motion.a
            href="/tour"
            className="glass font-inter text-white rounded-[clamp(12px,1vw,16px)] text-[17px] px-3 py-1.75"
            initial={{ opacity: 0, y: 30 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.8, delay: 1.2, ease },
            }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97, y: 0 }}
          >
            Discover{" "}
            <span className="font-eb-garamond">
              JAWLAH<span className="">.</span>
            </span>
          </motion.a>
        </div>
      </main>

      <motion.footer
        className="absolute bottom-2 z-10 ml-8 lg:flex hidden gap-1.25"
        variants={socialsContainer}
        initial="hidden"
        animate="show"
      >
        {socialLinks.map((social) => (
          <motion.a
            className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center"
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
            key={social.id}
            href={social.path}
            aria-label={social.alt}
            variants={socialItem}
          >
            <img
              className={social.cls}
              src={social.src}
              alt={social.alt}
              loading="lazy"
            />
          </motion.a>
        ))}
      </motion.footer>
    </MotionConfig>
  );
}
