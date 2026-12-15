import { motion, type Variants } from "framer-motion";
import NavBar from "../components/NavBar";
import groupPeopleCamelsDesert from "../assets/images/group-people-camels-desert.webp";
import Mountain from "../assets/images/Mountain.webp";
import Instagram from "../assets/icons/Instagram.png";
import Feacbook from "../assets/icons/facebook.svg";
import X from "../assets/icons/X.svg";
import youtube from "../assets/icons/Youtube.svg";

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
    <>
      <NavBar />

      <main className="relative h-screen overflow-hidden">
        {/* Scene: bg + text + mountain kay-dirou zoom-out m3a ba3d */}
        <motion.div
          className="absolute inset-0 origin-bottom"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease }}
        >
          <img
            className="w-full h-screen object-cover"
            src={groupPeopleCamelsDesert}
            alt=""
          />

          <div className="absolute inset-x-0 bottom-[50svh] flex justify-center px-4 lg:px-8">
            <motion.h1
className="font-title font-bold text-nowrap leading-none translate-y-[35%]
text-7xl lg:text-[196px] text-transparent mix-blend-color-burn
bg-[linear-gradient(110deg,#9e8a45_0%,#9e8a45_40%,#ffdd8b_50%,#9e8a45_60%,#9e8a45_100%)]
bg-[length:250%_100%] bg-clip-text
animate-[shine_13s_linear_infinite]"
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
              JAWLAH
              <span className="font-amiri text-(--color-brown) mix-blend-color-burn">
                .
              </span>
            </motion.h1>
          </div>

          <motion.img
            className="w-full absolute object-cover h-[55svh] bottom-0 object-top"
            src={Mountain}
            alt=""
            initial={{ y: 45 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.25, ease }}
          />
        </motion.div>

        <div className="absolute bottom-0 left-0 flex justify-center w-full mb-16">
          <motion.a
            href="/tour"
            className="glass text-white rounded-[clamp(12px,1vw,16px)] text-[17px] px-3 py-1.75 font-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Discover{" "}
            <span className="font-title">
              JAWLAH<span className="">.</span>
            </span>
          </motion.a>
        </div>
      </main>

      <motion.footer
        className="absolute bottom-2 z-10 ml-8 lg:flex hidden gap-[5px]"
        variants={socialsContainer}
        initial="hidden"
        animate="show"
      >
        <motion.a
          href="/"
          className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center"
          aria-label="Instagram"
          variants={socialItem}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.9 }}
        >
          <img
            className="social-icon"
            src={Instagram}
            alt="Instagram"
            loading="lazy"
          />
        </motion.a>

        <motion.a
          href="/"
          className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center"
          aria-label="Facebook"
          variants={socialItem}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.9 }}
        >
          <img
            className="social-icon"
            src={Feacbook}
            alt="Facebook"
            loading="lazy"
          />
        </motion.a>

        <motion.a
          href="/"
          className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center"
          aria-label="Youtube"
          variants={socialItem}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.9 }}
        >
          <img
            className="social-icon"
            src={youtube}
            alt="Youtube"
            loading="lazy"
          />
        </motion.a>

        <motion.a
          href="/"
          className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center"
          aria-label="X (Twitter)"
          variants={socialItem}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.9 }}
        >
          <img
            className="size-[clamp(27px,2vw,45px)]"
            src={X}
            alt="X"
            loading="lazy"
          />
        </motion.a>
      </motion.footer>
    </>
  );
}
