import { socials } from "../../data/footer";
import {fields} from "../../data/contact"
import { Icon } from "@iconify/react";
import { motion, MotionConfig, type Variants } from "framer-motion";

const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const title: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.3 },
} as const;


export default function MessageUS() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="reach" className="mx-6 lg:mx-24 mt-10 overflow-hidden lg:mt-8">
        <div className="flex flex-col justify-around lg:flex-row">
          <motion.div {...inView} className="font-andalus mb-10 text-4xl lg:text-6xl xl:w-440 2xl:text-7xl">
            <h2 className="overflow-hidden py-1">
              <motion.span variants={title} className="block">
                Message us
              </motion.span>
            </h2>
          </motion.div>

          <div>
            <motion.div {...inView} variants={group}>
              <motion.p variants={item} className="font-DmSans text-xl 2xl:text-2xl">
                Fill in the information required in the form and we will get back to
                you. Or contact JAWLAH. via our social media channels.
              </motion.p>

              <motion.ul variants={group} className="my-8 flex gap-2.5">
                {socials.map(([name, icon, href]) => (
                  <motion.li
                    key={name}
                    variants={item}
                    whileHover={{ y: -6, rotate: -6, scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <a
                      href={href}
                      aria-label={name}
                      className="grid size-12 place-items-center rounded-full! bg-brown text-gold lg:size-14"
                    >
                      <Icon icon={icon} width="28" height="28" />
                    </a>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.p variants={item} className="font-DmSans text-xl 2xl:text-2xl my-8">
                Your information will be kept private and confidential and will be
                used by JAWLAH only. Fields marked * must be completed before
                submitting. All details provided by you will be held by JAWLAH and
                used in accordance with our Privacy Policy.
              </motion.p>
            </motion.div>

            <form method="post" id="contactForm" className="flex w-full max-w-xl flex-col gap-8 md:gap-10">
              {fields.map(({ label, icon, ...field }) => (
                <motion.div key={field.name} {...inView} variants={item} className="flex flex-col gap-1">
                  <label htmlFor={field.name} className="label">
                    {label}
                  </label>
                  <div className="relative">
                    <input {...field} id={field.name} className="input" />
                    <Icon icon={icon} aria-hidden="true" className="icon" />
                  </div>
                </motion.div>
              ))}

              <motion.div {...inView} variants={item} className="flex flex-col gap-1">
                <label htmlFor="message" className="label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Type here.."
                  className="input resize-y pr-0"
                />
              </motion.div>

              <motion.div {...inView} variants={item} className="flex justify-center lg:block">
                <motion.button
                  type="submit"
                  name="submit"
                  id="submitBtn"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-DmSans rounded-full bg-brown px-8 py-4 text-base font-semibold text-gold transition-opacity hover:opacity-90 sm:w-auto md:text-xl mb-20 cursor-pointer"
                >
                  Send message
                </motion.button>
              </motion.div>
            </form>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}