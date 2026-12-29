import { addMinutes, format, isBefore, set } from "date-fns";
import { MotionConfig, motion, type Variants } from "motion/react";

type Props = {
  readonly date: Date;
  readonly duration: number;
  readonly time: string | undefined;
  readonly onChange: (time: string) => void;
  readonly onBack: () => void;
  readonly onNext: () => void;
};

const page: Variants = {
  show: { transition: { staggerChildren: 0.1 } },
};

const left: Variants = {
  hidden: { opacity: 0, x: -30, filter: "blur(6px)" },
  show: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const up: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

const slotAnim: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: 0.3 + i * 0.025 },
  }),
};

export default function TimeStep({
  date,
  duration,
  time,
  onChange,
  onBack,
  onNext,
}: Props) {
  const start = set(date, {
    hours: 10,
    minutes: 0,
    seconds: 0,
    milliseconds: 0,
  });
  const slots = Array.from({ length: 24 }, (_, i) => addMinutes(start, i * 30));
  const now = new Date();

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        variants={page}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-7xl px-6 lg:px-16 py-8 font-DmSans"
      >
        <motion.h1 variants={left} className="font-andalus text-3xl">
          Select available time
        </motion.h1>
        <motion.p variants={left} className="mt-2 text-sm">
          All times are in local time (GMT+1)
        </motion.p>

        <motion.div
          variants={left}
          className="mt-5 flex flex-wrap gap-8 text-sm"
        >
          <p>
            <strong>Selected Date:</strong> {format(date, "dd MMMM yyyy")}
          </p>
          <p>
            <strong>Duration:</strong> {duration} min
          </p>
          <p>
            <strong>Capacity:</strong> 30
          </p>
        </motion.div>

        <motion.div variants={up} className="glass mt-4 rounded-2xl p-4">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {slots.map((slot, i) => {
              const value = format(slot, "HH:mm");
              const selected = time === value;
              const past = isBefore(slot, now);

              return (
                <motion.button
                  key={value}
                  type="button"
                  custom={i}
                  variants={slotAnim}
                  whileHover={past ? undefined : { y: -3 }}
                  whileTap={past ? undefined : { scale: 0.94 }}
                  disabled={past}
                  aria-pressed={selected}
                  onClick={() => onChange(value)}
                  className={`relative cursor-pointer rounded-md border py-3 text-sm font-bold disabled:cursor-default disabled:border-transparent disabled:bg-white/40 disabled:text-black/30 disabled:line-through ${
                    selected
                      ? "border-green-800 text-white"
                      : "border-green-800 bg-white/30 hover:bg-white/60"
                  }`}
                >
                  {selected && (
                    <motion.span
                      initial={{ opacity: 0, borderRadius: "20%" }}
                      animate={{ opacity: 1, borderRadius: "4px" }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="absolute inset-0 bg-brown"
                    />
                  )}
                  <span className="relative">{format(slot, "hh:mm a")}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="mt-5 flex gap-8 border-t border-white/30 pt-4 text-[11px] lg:text-xs">
            <span className="text-green-800">● Available</span>
            <span className="text-yellow-700">● Limited</span>
            <span className="text-red-800">● Fully booked</span>
            <span className="text-black/40">● Not available</span>
          </div>
        </motion.div>

        <motion.div variants={up} className="mt-6 flex justify-between">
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
            disabled={!time}
            animate={{ scale: time ? [1, 1.08, 1] : 1 }}
            whileHover={time ? { x: 4 } : undefined}
            whileTap={time ? { scale: 0.95 } : undefined}
            className="cursor-pointer rounded-md bg-brown px-6 py-3 text-sm font-bold text-gold disabled:cursor-default disabled:opacity-50"
          >
            Next: Participants ›
          </motion.button>
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
}
