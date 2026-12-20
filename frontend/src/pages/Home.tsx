import { useState, useRef, useEffect } from "react";
import { motion, type Variants, MotionConfig } from "framer-motion";
import { Link } from "react-router-dom";
import hero640 from "../assets/images/group-people-camels-desert-640.webp";
import hero1080 from "../assets/images/group-people-camels-desert-1080.webp";
import hero1600 from "../assets/images/group-people-camels-desert-1600.webp";
import mountain1200 from "../assets/images/Mountain-1200.webp";
import mountain800 from "../assets/images/Mountain-800.webp";
import { socialLinks } from "../data/socialLinks";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const socialsContainer: Variants = {
  hidden: {},
  show: { transition: { delayChildren: 1.4, staggerChildren: 0.1 } },
};

const socialItem: Variants = {
  hidden: { opacity: 0, x: -20, scale: 0.8 },
  show: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.5, ease } },
};

const MotionLink = motion.create(Link);

export default function Home() {
  const [heroLoaded, setHeroLoaded] = useState<boolean>(false);
  const [mountainLoaded, setMountainLoaded] = useState<boolean>(false);
  const ready = heroLoaded && mountainLoaded;
  const heroRef = useRef<HTMLImageElement>(null);
  const mountainRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (heroRef.current?.complete) setHeroLoaded(true);
    if (mountainRef.current?.complete) setMountainLoaded(true);

    const t = setTimeout(() => {
      setHeroLoaded(true);
      setMountainLoaded(true);
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative h-svh overflow-hidden bg-linear-to-b from-[#5b86c4] to-[#d9b98a]">
        <motion.div
          className="absolute inset-0 origin-bottom"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
        >
          <img
            ref={heroRef}
            className="h-full w-full object-cover"
            src={hero1080}
            srcSet={`${hero640} 640w, ${hero1080} 1080w, ${hero1600} 1600w`}
            sizes="100vw"
            width={2500}
            height={1667}
            alt="Caravane de chameaux dans le désert"
            fetchPriority="high"
            decoding="async"
            onLoad={() => setHeroLoaded(true)}
            onError={() => setHeroLoaded(true)}
          />

          <div className="absolute inset-x-0 bottom-[55svh] flex justify-center px-4 lg:bottom-[50svh] lg:px-8">
            <motion.h1
              className="hero-title"
              initial={{ y: "160%", backgroundPosition: "100% 0%", opacity: 0 }}
              animate={
                ready
                  ? {
                      y: "0%",
                      backgroundPosition: ["100% 0%", "0% 0%"],
                      opacity: 1,
                    }
                  : {}
              }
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
              <span className="font-amiri-quran text-brown" aria-hidden="true">
                .
              </span>
            </motion.h1>
          </div>

          <motion.img
            ref={mountainRef}
            className="absolute bottom-0 h-[55svh] w-full object-cover object-top"
            src={mountain1200}
            srcSet={`${mountain800} 800w, ${mountain1200} 1200w`}
            sizes="100vw"
            width={1200}
            height={386}
            alt=""
            decoding="async"
            onLoad={() => setMountainLoaded(true)}
            onError={() => setMountainLoaded(true)}
            initial={{ y: 45 }}
            animate={ready ? { y: 0 } : {}}
            transition={{ duration: 1.25, ease }}
          />
        </motion.div>

        <div className="absolute bottom-0 left-0 mb-16 flex w-full justify-center">
          <MotionLink
            to="/tour"
            className="glass font-inter font-normal rounded-[clamp(12px,1vw,16px)] px-3 py-1.75 text-[17px] text-white"
            initial={{ opacity: 0, y: 30 }}
            animate={
              ready
                ? {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.8, delay: 1.2, ease },
                  }
                : {}
            }
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97, y: 0 }}
          >
            Discover{" "}
            <span className="font-eb-garamond font-normal">JAWLAH.</span>
          </MotionLink>
        </div>
      </main>

      <motion.aside
        className="absolute bottom-2 z-10 ml-8 hidden gap-1.25 lg:flex"
        variants={socialsContainer}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
      >
        {socialLinks.map((social) => (
          <motion.a
            target="_blank"
            rel="noopener noreferrer"
            className="glass flex size-[clamp(38px,2.8vw,58px)] items-center justify-center rounded-lg"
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
      </motion.aside>
    </MotionConfig>
  );
}
