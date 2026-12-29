import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { rows, type Participants } from "../../data/booking";

type Props = {
  readonly value: Participants;
  readonly onChange: (value: Participants) => void;
  readonly onBack: () => void;
  readonly onNext: () => void;
};

const page: Variants = {
  show: { transition: { staggerChildren: 0.1 } },
};

const left: Variants = {
  hidden: { opacity: 0, x: -30, filter: "blur(6px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: "easeOut" } },
};

const up: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
};

export default function ParticipantsStep({ value, onChange, onBack, onNext }: Props) {
  const total = value.adults + value.children + value.infants;
  const ready = value.adults > 0;

  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        variants={page}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-7xl px-6 lg:px-16 py-8 font-DmSans"
      >
        <motion.h1 variants={left} className="font-andalus text-2xl lg:text-3xl">
          Select number of participants
        </motion.h1>
        <motion.p variants={left} className="mt-2 text-sm">
          Select the number of people for your booking
        </motion.p>

        <motion.div variants={up} className="glass mt-6 divide-y divide-white/30 rounded-2xl px-6 py-4">
          {rows.map(({ key, label, age }) => (
            <motion.div key={key} variants={left} className="flex items-center justify-between py-4">
              <p>
                <strong>{label}</strong> <span className="ml-1 text-[12px] lg:text-sm">{age}</span>
              </p>
              <div className="flex items-center gap-4">
                <motion.button
                  type="button"
                  aria-label={`Remove ${label}`}
                  disabled={value[key] === 0}
                  whileTap={value[key] > 0 ? { scale: 0.85 } : undefined}
                  onClick={() => onChange({ ...value, [key]: value[key] - 1 })}
                  className="ParticipantCounter"
                >
                  −
                </motion.button>
                <span className="relative flex h-6 w-6 items-center justify-center overflow-hidden font-bold">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={value[key]}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {value[key]}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <motion.button
                  type="button"
                  aria-label={`Add ${label}`}
                  disabled={total >= 30}
                  whileTap={total < 30 ? { scale: 0.85 } : undefined}
                  onClick={() => onChange({ ...value, [key]: value[key] + 1 })}
                  className="ParticipantCounter"
                >
                  +
                </motion.button>
              </div>
            </motion.div>
          ))}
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
            disabled={!ready}
            animate={{ scale: ready ? [1, 1.08, 1] : 1 }}
            whileHover={ready ? { x: 4 } : undefined}
            whileTap={ready ? { scale: 0.95 } : undefined}
            className="cursor-pointer rounded-md bg-brown px-6 py-3 text-sm font-bold text-gold disabled:cursor-default disabled:opacity-50"
          >
            Next: Review Booking ›
          </motion.button>
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
}