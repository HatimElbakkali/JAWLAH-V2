import { DayPicker } from "@daypicker/react";
import { startOfToday } from "date-fns";
import { MotionConfig, motion, type Variants } from "motion/react";

type Props = {
  readonly date: Date | undefined;
  readonly onChange: (date: Date | undefined) => void;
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

const zoom: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 160, damping: 18 } },
};

const up: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function DateStep({ date, onChange, onBack, onNext }: Props) {
  const today = startOfToday();

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        variants={page}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-7xl px-6 lg:px-16 py-8"
      >
        <motion.h1 variants={left} className="font-andalus text-3xl">
          Select your date
        </motion.h1>
        <motion.p variants={left} className="mt-2 font-DmSans text-sm">
          Choose the date you want to book
        </motion.p>

        <motion.div variants={zoom} className="glass mt-6 rounded-2xl p-6 font-DmSans">
          <DayPicker
            mode="single"
            selected={date}
            onSelect={onChange}
            disabled={{ before: today }}
            startMonth={today}
            classNames={{
              months: "relative",
              month_caption: "flex h-10 items-center justify-center font-bold",
              nav: "absolute inset-x-0 top-0 flex h-10 items-center justify-between",
              button_previous: "cursor-pointer rounded-full p-2 transition hover:bg-white/20 active:scale-90 aria-disabled:cursor-default aria-disabled:opacity-30",
              button_next: "cursor-pointer rounded-full p-2 transition hover:bg-white/20 active:scale-90",
              chevron: "size-4 fill-current",
              month_grid: "mt-4 w-full table-fixed",
              weekday: "py-3 text-center text-xs font-bold",
              week: "motion-safe:animate-row nth-2:[animation-delay:60ms] nth-3:[animation-delay:120ms] nth-4:[animation-delay:180ms] nth-5:[animation-delay:240ms] nth-6:[animation-delay:300ms]",
              day: "h-12 text-center text-sm font-semibold text-green-800",
              day_button: "size-10 rounded-full transition enabled:cursor-pointer enabled:hover:scale-110 enabled:hover:bg-white/20 enabled:active:scale-90",
              selected: "[&>button]:bg-[#231709]! [&>button]:text-white [&>button]:animate-step-pop",
              disabled: "text-black/40!",
            }}
          />

          <div className="mt-4 flex gap-5 border-t border-white/30 pt-4 text-xs">
            <span className="text-green-800">● Available</span>
            <span className="text-black/40">● Not available</span>
          </div>
        </motion.div>

        <motion.div variants={up} className="mt-6 flex justify-between font-DmSans">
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
            disabled={!date}
            animate={{ scale: date ? [1, 1.08, 1] : 1 }}
            whileHover={date ? { x: 4 } : undefined}
            whileTap={date ? { scale: 0.95 } : undefined}
            className="cursor-pointer rounded-md bg-brown px-6 py-3 text-sm font-bold text-gold disabled:cursor-default disabled:opacity-50"
          >
            Next: Select Duration ›
          </motion.button>
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
}