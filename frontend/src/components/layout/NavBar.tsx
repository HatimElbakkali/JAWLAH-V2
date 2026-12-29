import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { NavLinksPC, NavLinksMB } from "../../data/navbar";
import LogoJawlah from "../../assets/logos/JawlahV2.webp";
import { useScrollDirection } from "../../hooks/useScrollDirection";
import TrackBookingButton from "../../components/ui/TrackBookingButton";

const headerVariants: Variants = {
  hidden: { y: -80 },
  visible: {
    y: 0,
    transition: { duration: 0.7, ease: "easeOut", when: "beforeChildren" },
  },
  away: {
    y: "-120%",
    transition: { duration: 0.4, ease: "easeInOut" },
  },
};

const desktopListVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
};

const desktopItemVariants: Variants = {
  hidden: { opacity: 0, y: -15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const panelVariants: Variants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 28,
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

const mobileItemVariants: Variants = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0 },
};

export default function NavBar() {
  const isHidden = useScrollDirection();
  const [openNavToggle, setOpenNavToggle] = useState<boolean>(false);

  useEffect(() => {
    if (isHidden) setOpenNavToggle(false);
  }, [isHidden]);

  return (
    <motion.header
      variants={headerVariants}
      initial="hidden"
      animate={isHidden ? "away" : "visible"}
      className="fixed mt-8 lg:mt-0 inset-x-0 top-0 z-10 mx-4 grid h-19 grid-cols-2 items-start lg:mx-8 lg:grid-cols-3"
    >
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="glass flex h-14 w-14 items-center justify-center rounded-full lg:h-19 lg:w-28 lg:rounded-t-none lg:rounded-b-4xl"
      >
        <Link to="/">
          <img
            className="size-12 lg:size-22 object-contain"
            src={LogoJawlah}
            alt="Jawlah"
            aria-label="Jawlah home"
          />
        </Link>
      </motion.div>
      <nav aria-label="Main navigation">
        <motion.button
          aria-label="Toggle navigation menu"
          aria-expanded={openNavToggle}
          aria-controls="mobile-menu"
          type="button"
          className="relative z-1001 ml-auto flex h-14 w-14 items-center justify-center rounded-full lg:hidden touch-manipulation [-webkit-tap-highlight-color:transparent]"
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={() => setOpenNavToggle((prev) => !prev)}
        >
          <span
            className="glass absolute inset-0 rounded-full"
            aria-hidden="true"
          />
          <motion.div
            className="bar absolute"
            style={{ transformOrigin: "center", willChange: "transform" }}
            initial={false}
            animate={
              openNavToggle ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }
            }
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />
          <motion.div
            className="bar absolute"
            style={{ transformOrigin: "center", willChange: "transform" }}
            initial={false}
            animate={
              openNavToggle ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }
            }
            transition={{ duration: 0.3, ease: "easeInOut" }}
          />
        </motion.button>

        <AnimatePresence>
          {openNavToggle && (
            <>
              <motion.div
                key="overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-99 bg-black/40 backdrop-blur-[5px]"
                onClick={() => setOpenNavToggle(false)}
                aria-hidden="true"
              />

              <motion.div
                key="panel"
                variants={panelVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="glass fixed top-0 right-0 z-999 flex h-dvh w-57.5 flex-col items-start rounded-none border-none px-6 pt-32 pb-20 shadow-[0_0_8px_rgba(0,0,0,0.493)]"
              >
                {NavLinksMB.map((link) => (
                  <motion.div key={link.id} variants={mobileItemVariants}>
                    <NavLink
                      to={link.path}
                      end={link.path === "/"}
                      className={({ isActive }) =>
                        `block whitespace-nowrap font-andalus text-[2rem] font-thin transition-colors duration-500 ${
                          isActive ? "text-gold" : "text-white"
                        }`
                      }
                      onClick={() => setOpenNavToggle(false)}
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
                <TrackBookingButton
                  variants={mobileItemVariants}
                  className="mt-4"
                />

                <motion.div
                  variants={mobileItemVariants}
                  className="mt-8 flex flex-col gap-2"
                >
                  <a
                    href="mailto:jawlah.contact@gmail.com"
                    className="font-inter text-[0.95rem] text-gold underline transition-colors duration-300"
                  >
                    jawlah.contact@gmail.com
                  </a>
                  <a
                    href="tel:+212600000000"
                    className="font-inter text-[0.95rem] text-gold underline transition-colors duration-300"
                  >
                    +212 6 00 00 00 00
                  </a>
                  <p className="font-inter mt-2 text-[0.85rem] leading-normal text-white">
                    Erg Chebbi, Merzouga Desert,
                    <br />
                    Drâa-Tafilalet Region,
                    <br />
                    52227 - Morocco
                  </p>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <div className="glass hidden lg:block lg:h-19 lg:w-fit lg:justify-self-center lg:rounded-b-[128px] lg:px-10">
          <motion.ul
            variants={desktopListVariants}
            initial="hidden"
            animate="visible"
            className="hidden lg:flex h-full items-center gap-6"
          >
            {NavLinksPC.map((link) => (
              <motion.li
                key={link.id}
                variants={desktopItemVariants}
                whileHover={{ y: -1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `inline-block font-amiri-quran text-[23px] whitespace-nowrap hover:text-gold pb-5 transition-colors duration-300 ${
                      isActive ? "text-gold" : "text-white"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </nav>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={desktopListVariants}
        className="hidden ml-auto lg:flex items-center justify-center lg:h-19 lg:w-fit"
      >
        <TrackBookingButton variants={desktopItemVariants} />
      </motion.div>
    </motion.header>
  );
}
