import { Icon } from "@iconify/react";
import { MotionConfig, motion, type Variants } from "motion/react";
import { items } from "../../data/booking";

const list: Variants = {
  show: { transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  show: { transition: { staggerChildren: 0.1 } },
};

const icon: Variants = {
  hidden: { opacity: 0, scale: 0 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 260, damping: 15 } },
};

const text: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export default function BookingFooter() {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="mt-auto bg-brown px-6 py-5 font-DmSans">
        <motion.div
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto grid max-w-6xl grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {items.map(([name, title, description]) => (
            <motion.div key={title} variants={item} className="flex justify-center items-center gap-3">
              <motion.span variants={icon} className="flex shrink-0 text-gold">
                <Icon icon={name} width={22} />
              </motion.span>
              <div className="text-xs text-bg">
                <motion.strong variants={text} className="block text-[12px] lg:text-sm">
                  {title}
                </motion.strong>
                <motion.p variants={text}>{description}</motion.p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </footer>
    </MotionConfig>
  );
}