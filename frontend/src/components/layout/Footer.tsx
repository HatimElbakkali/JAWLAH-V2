import { useRef } from "react";
import { Icon } from "@iconify/react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import logo from "../../assets/logos/Jawlah.webp";
import dunes from "../../assets/images/dunes.webp";
import { Link } from "react-router-dom";

type Contact = {
  icon: string;
  text: string;
  href?: string;
  width?: string;
  height?: string;
};

const links: [label: string, href: string][] = [
  ["Home", "/"],
  ["Tour", "/tour"],
  ["Booking", "/booking"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
];

const MotionLink = motion.create(Link);

const socials: [name: string, icon: string, href: string][] = [
  ["X", "ri:twitter-x-fill", "#"],
  ["Instagram", "ri:instagram-line", "#"],
  ["YouTube", "ri:youtube-fill", "#"],
  ["Facebook", "akar-icons:facebook-fill", "#"],
];

const contacts: Contact[] = [
  {
    icon: "andrsrxn:mail",
    text: "jawlah.contact@gmail.com",
    href: "mailto:jawlah.contact@gmail.com",
    width: "18",
    height: "18",
  },
  {
    icon: "ph:phone",
    text: "+212 6 00 00 00 00",
    href: "tel:+212600000000",
    width: "19",
    height: "19",
  },
  {
    icon: "akar-icons:location",
    text: "Erg Chebbi, Merzouga Desert,\nDrâa-Tafilalet Region,\n52227 - Morocco",
    width: "18",
    height: "18",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

// l colonnes kaybanou wa7da mor wa7da
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
// o west koll colonne, l elements kaybanou b tartib
const column: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
// l khet kaytrsem mn lwest
const line: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1.2, ease } },
};

const focus =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";
const heading = "mb-3 text-base font-normal text-gold lg:text-[16px]";
const underline =
  "bg-linear-to-r from-current to-current bg-no-repeat bg-right-bottom bg-[length:0%_1px] pb-0.5 transition-[background-size,color] duration-300 ease-out hover:bg-left-bottom hover:bg-[length:100%_1px] focus-visible:bg-left-bottom focus-visible:bg-[length:100%_1px] motion-reduce:transition-none";

export default function Footer() {
  const dunesRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  // parallax: dunes kaytl3ou m3a scroll
  const { scrollYProgress } = useScroll({
    target: dunesRef,
    offset: ["start end", "end end"],
  });
  const dunesY = useTransform(scrollYProgress, [0, 1], ["25%", "0%"]);

  return (
    <MotionConfig reducedMotion="user">
      <footer className="overflow-hidden bg-brown font-DmSans font-extralight text-white">
        <div className="px-5 sm:px-16">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="mx-auto max-w-6xl pt-10 lg:pt-14"
          >
            <div className="grid gap-8 pb-8 sm:grid-cols-2 lg:grid-cols-[1fr_200px_280px]">
              <motion.div
                variants={column}
                className="sm:col-span-2 lg:col-span-1"
              >
                <motion.img
                  variants={item}
                  src={logo}
                  alt="Jawlah"
                  className="w-20 lg:w-24"
                />
                <motion.p
                  variants={item}
                  className="mt-3 max-w-xs text-sm leading-relaxed lg:text-base"
                >
                  Your gateway to authentic desert adventures in Morocco.
                </motion.p>
                <motion.ul variants={column} className="mt-5 flex gap-2.5">
                  {socials.map(([name, icon, href]) => (
                    <motion.li variants={item} key={name}>
                      <motion.a
                        href={href}
                        aria-label={name}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.94 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 22,
                        }}
                        className={`grid h-9 w-9 place-items-center rounded-full! bg-gold text-brown lg:h-8 lg:w-8 ${focus}`}
                      >
                        <Icon icon={icon} width="18" height="18" />
                      </motion.a>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>

              <motion.nav variants={column} aria-label="Footer">
                <motion.h2 variants={item} className={heading}>
                  NAVIGATION
                </motion.h2>
                <ul className="space-y-1.5 text-sm lg:text-base">
                  {links.map(([label, href]) => (
                    <motion.li variants={item} key={label}>
                      <MotionLink
                        whileHover={{ x: 1 }}
                        to={href}
                        className={`inline-block hover:text-[#c4aa5c] ${focus}`}
                      >
                        {label}
                      </MotionLink>
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>

              <motion.div variants={column}>
                <motion.h2 variants={item} className={heading}>
                  CONTACTS
                </motion.h2>
                <address className="not-italic">
                  <ul className="space-y-3 text-sm lg:text-base">
                    {contacts.map(({ icon, text, href, width, height }) => (
                      <motion.li
                        variants={item}
                        key={icon}
                        className="flex items-start gap-3"
                      >
                        <Icon
                          icon={icon}
                          width={width}
                          height={height}
                          className="mt-1 shrink-0 text-[#9e8844]"
                        />
                        {href ? (
                          <a
                            href={href}
                            className={`min-w-0 wrap-break-word hover:text-[#c4aa5c] ${underline} ${focus}`}
                          >
                            {text}
                          </a>
                        ) : (
                          <span className="min-w-0 whitespace-pre-line">
                            {text}
                          </span>
                        )}
                      </motion.li>
                    ))}
                  </ul>
                </address>
              </motion.div>
            </div>

            <motion.div variants={line} className="h-px bg-white/10" />

            <motion.div
              variants={item}
              className="flex flex-col items-center gap-3 pt-5 text-center sm:flex-row sm:justify-between"
            >
              <p className="text-sm lg:text-[14px]">
                © Copyright 2026{" "}
                <span className="font-eb-garamond text-lg text-[#a8954f] lg:text-xl pl-1 lg:pl-2">
                  JAWLAH
                </span>
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-[#9e8844] lg:text-[14px]">
                <a
                  href="/privacy"
                  className={`hover:text-[#c4aa5c] ${underline} ${focus}`}
                >
                  Privacy Policy
                </a>
                <a
                  href="/terms"
                  className={`hover:text-[#c4aa5c] ${underline} ${focus}`}
                >
                  Terms of Use
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div ref={dunesRef} className="relative mt-4 overflow-hidden">
          <motion.img
            src={dunes}
            alt=""
            style={{ y: reduceMotion ? 0 : dunesY }}
            className="block h-28 w-full object-cover object-top sm:h-36 md:h-44 lg:h-[18vw]"
          />
        </div>
      </footer>
    </MotionConfig>
  );
}
