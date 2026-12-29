import { Icon } from "@iconify/react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { options } from "../../data/booking";

type Props = {
  readonly duration: number | undefined;
  readonly onChange: (minutes: number) => void;
  readonly onBack: () => void;
  readonly onNext: () => void;
};

const page: Variants = {
  show: { transition: { staggerChildren: 0.12 } },
};

const left: Variants = {
  hidden: { opacity: 0, x: -30, filter: "blur(6px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: "easeOut" } },
};

const card: Variants = {
  hidden: (i: number) => ({ opacity: 0, x: i === 0 ? -40 : 40, scale: 0.95 }),
  show: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", stiffness: 160, damping: 18 } },
};

const up: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function DurationStep({ duration, onChange, onBack, onNext }: Props) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        variants={page}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-7xl px-6 lg:px-16 py-8 font-DmSans"
      >
        <motion.h1 variants={left} className="font-andalus text-3xl">Select duration</motion.h1>
        <motion.p variants={left} className="mt-2 text-sm">
          Choose how long you want to enjoy the experience
        </motion.p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {options.map((option, i) => {
            const selected = duration === option.minutes;

            return (
              <motion.button
                key={option.minutes}
                type="button"
                custom={i}
                variants={card}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.97 }}
                aria-pressed={selected}
                onClick={() => onChange(option.minutes)}
                className={`glass relative flex cursor-pointer flex-col items-center rounded-xl border-2! p-7 ${
                  selected ? "border-brown!" : ""
                }`}
              >
                <AnimatePresence>
                  {selected && (
                    <motion.span
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0 }}
                      className="absolute top-3 right-3 flex size-6 items-center justify-center rounded-full bg-brown text-white"
                    >
                      <Icon icon="lucide:check" width={14} />
                    </motion.span>
                  )}
                </AnimatePresence>
                <motion.span
                  animate={{ rotate: selected ? 360 : 0 }}
                  transition={{ duration: 0.6 }}
                  className="flex size-12 items-center justify-center rounded-full bg-white/30 text-[#5a2d12]"
                >
                  <Icon icon="lucide:clock" width={24} />
                </motion.span>
                <span className="mt-4 text-2xl font-bold">{option.minutes} min</span>
                <span className="text-xs font-bold">{option.label}</span>
                <span className="mt-2 text-sm">{option.text}</span>
                <span className="mt-5 text-sm">
                  From <strong className="text-lg">${option.price}</strong> / person
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.div variants={up} className="glass mt-10 flex items-center gap-3 rounded-lg p-4 text-sm">
          <Icon icon="lucide:shield-alert" width={22} className="text-[#5a2d12]" />
          More time means more dunes to explore.
        </motion.div>

        <motion.div variants={up} className="mt-12 flex justify-between">
          <motion.button
            type="button"
            onClick={onBack}
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
            className="glass cursor-pointer rounded-md px-6 py-3 text-sm font-bold"
          >
            ‹ Back
          </motion.button>
          <motion.button
            type="button"
            onClick={onNext}
            disabled={!duration}
            animate={{ scale: duration ? [1, 1.08, 1] : 1 }}
            whileHover={duration ? { x: 4 } : undefined}
            whileTap={duration ? { scale: 0.95 } : undefined}
            className="cursor-pointer rounded-md bg-brown px-6 py-3 text-sm font-bold text-gold disabled:cursor-default disabled:opacity-50"
          >
            Next: Select Time ›
          </motion.button>
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
}