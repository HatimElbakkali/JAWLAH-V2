import { motion, MotionConfig, type Variants } from "framer-motion";
import LogoSecondary from "../../components/ui/LogoSecondary";
import { contactInfo } from "../../data/contact";
import camelWithMen from "../../assets/images/men-with-camel-rest.webp";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const iconBox: Variants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -12 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.7, ease },
  },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, clipPath: "inset(0 0 0 100%)", scale: 1.1 },
  show: {
    opacity: 1,
    clipPath: "inset(0 0 0 0%)",
    scale: 1,
    transition: { duration: 1.3, ease },
  },
};

export default function ReachSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="reach" className="mx-6 lg:mx-24 mt-10 overflow-hidden lg:mt-20 border-b lg:pb-32 pb-12">
        <div className="flex flex-col justify-around gap-10 2xl:gap-0 lg:flex-row">
          <motion.h2
            className="font-andalus mb-10 text-4xl lg:text-6xl xl:w-160 2xl:text-7xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
          >
            Contact <LogoSecondary />
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 gap-15 lg:grid-cols-2 lg:gap-y-25"
            variants={grid}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {contactInfo.map(
              ({ id, icon, alt, title, description, link, href }) => (
                <motion.article key={id} variants={fadeUp}>
                  <motion.div
                    className="flex h-20 w-20 items-center justify-center rounded-br-2xl border-2 border-dashed border-black"
                    variants={iconBox}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  >
                    <img className="size-8" src={icon} alt={alt} />
                  </motion.div>
                  <div>
                    <h3 className="font-DmSans my-2 text-xl font-semibold 2xl:text-2xl">
                      {title}
                    </h3>
                    <p className="font-DmSans text-base font-normal whitespace-pre-line 2xl:text-xl">
                      {description}
                    </p>
                    <a
                      href={href}
                      className="font-DmSans text-xl font-semibold 2xl:text-2xl hover:text-gold transition duration-300"
                    >
                      {link}
                    </a>
                  </div>
                </motion.article>
              ),
            )}
          </motion.div>
        </div>

        <div className="mt-10 flex justify-end xl:mt-20 xl:ml-18 2xl:ml-0">
          <motion.div
            className="w-full xl:w-[56.5%] 2xl:w-[58%]"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: "some" }}
          >
            <motion.img
              src={camelWithMen}
              alt="Camels resting in the Merzouga Desert"
              className="block w-full"
              variants={imageReveal}
              decoding="async"
            />
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}