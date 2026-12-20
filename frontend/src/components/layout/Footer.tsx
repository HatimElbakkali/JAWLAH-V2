import { Icon } from "@iconify/react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import logo from "../../assets/logos/Jawlah.webp";
import dunes from "../../assets/images/dunes.webp";

type Contact = { icon: string; text: string; href?: string };

const links: [label: string, href: string][] = [
  ["Home", "/"],
  ["Tour", "/tour"],
  ["Booking", "/booking"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
];

// Bdel "#" b les liens dyal comptes dyalk
const socials: [name: string, icon: string, href: string][] = [
  ["X", "ri:twitter-x-fill", "#"],
  ["Instagram", "ri:instagram-line", "#"],
  ["YouTube", "ri:youtube-fill", "#"],
  ["Facebook", "ri:facebook-fill", "#"],
];

const contacts: Contact[] = [
  {
    icon: "ph:envelope-simple",
    text: "jawlah.contact@gmail.com",
    href: "mailto:jawlah.contact@gmail.com",
  },
  { icon: "ph:phone", text: "+212 6 00 00 00 00", href: "tel:+212600000000" },
  {
    icon: "ph:map-pin",
    text: "Erg Chebbi, Merzouga Desert,\nDrâa-Tafilalet Region,\n52227 - Morocco",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const focus =
  "rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold";
const heading = "mb-4 text-xl font-semibold text-gold lg:text-[22px]";

export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="overflow-hidden bg-brown font-['DM_Sans',sans-serif] text-white">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-306 px-6 pt-14 lg:pt-24"
        >
          <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1fr_265px_300px] lg:gap-0">
            <motion.div variants={item} className="sm:col-span-2 lg:col-span-1">
              <img src={logo} alt="Jawlah" className="w-28" />
              <p className="mt-4 max-w-xs text-lg leading-relaxed lg:text-xl font-DmSans">
                Your gateway to authentic desert adventures in Morocco.
              </p>
              <ul className="mt-8 flex gap-3 lg:gap-2.5">
                {socials.map(([name, icon, href]) => (
                  <li key={name}>
                    <motion.a
                      href={href}
                      aria-label={name}
                      whileHover={{ y: -4, scale: 1.1 }}
                      whileTap={{ scale: 0.92 }}
                      className={`grid h-10 w-10 place-items-center rounded-full! bg-gold text-brown lg:h-8.5 lg:w-8.5 ${focus}`}
                    >
                      <Icon icon={icon} width="22" height="22" />
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.nav variants={item} aria-label="Footer">
              <h2 className={heading}>NAVIGATION</h2>
              <ul className="space-y-2 text-lg lg:text-xl">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <motion.a
                      href={href}
                      whileHover={{ x: 6 }}
                      className={`inline-block hover:text-[#c4aa5c] ${focus}`}
                    >
                      {label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.nav>

            <motion.div variants={item}>
              <h2 className={heading}>CONTACTS</h2>
              <address className="not-italic">
                <ul className="space-y-3 text-lg lg:text-xl">
                  {contacts.map(({ icon, text, href }) => (
                    <li key={icon} className="flex items-start gap-3.5">
                      <Icon
                        icon={icon}
                        width="22"
                        height="22"
                        className="mt-1 shrink-0 text-[#9e8844]"
                      />
                      {href ? (
                        <a
                          href={href}
                          className={`min-w-0 wrap-break-word hover:text-[#c4aa5c] ${focus}`}
                        >
                          {text}
                        </a>
                      ) : (
                        <span className="min-w-0 whitespace-pre-line">
                          {text}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </address>
            </motion.div>
          </div>

          <motion.div
            variants={item}
            className="flex flex-col items-center gap-5 border-t border-white/10 pt-8 text-center sm:flex-row sm:justify-between lg:-mx-6 lg:px-6"
          >
            <p className="text-lg lg:text-xl">
              © Copyright 2026{" "}
              <span className="font-eb-garamond text-2xl text-[#a8954f] lg:text-[26px]">
                JAWLAH
              </span>
            </p>
            <div className="flex gap-8 text-lg text-[#9e8844] lg:gap-10 lg:pr-5 lg:text-xl">
              <a
                href="/privacy"
                className={`underline underline-offset-4 hover:text-[#c4aa5c] ${focus}`}
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className={`underline underline-offset-4 hover:text-[#c4aa5c] ${focus}`}
              >
                Terms of Use
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mt-6 overflow-hidden"
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <motion.img
            src={dunes}
            alt=""
            className="block h-40 w-full object-cover object-top opacity-60 sm:h-56 md:h-64 lg:h-[26vw]"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-brown to-transparent" />
        </motion.div>
      </footer>
    </MotionConfig>
  );
}
