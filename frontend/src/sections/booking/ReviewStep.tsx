import { Icon } from "@iconify/react";
import { format } from "date-fns";
import { MotionConfig, motion, type Variants } from "motion/react";
import { type Participants, type Guest, fields } from "../../data/booking";

type Props = {
  readonly date: Date;
  readonly duration: number;
  readonly time: string;
  readonly participants: Participants;
  readonly guest: Guest;
  readonly onGuestChange: (guest: Guest) => void;
  readonly onBack: () => void;
  readonly onConfirm: (total: number) => void;
};

const page: Variants = {
  show: { transition: { staggerChildren: 0.12 } },
};

const left: Variants = {
  hidden: { opacity: 0, x: -30, filter: "blur(6px)" },
  show: { opacity: 1, x: 0, filter: "blur(0px)", transition: { duration: 0.45, ease: "easeOut" } },
};

const card: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 160, damping: 18, staggerChildren: 0.07 },
  },
};

const row: Variants = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3 } },
};

const pop: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 12 } },
};

export default function ReviewStep({ date, duration, time, participants, guest, onGuestChange, onBack, onConfirm }: Props) {
  const { adults, children, infants } = participants;
  const adultPrice = duration === 30 ? 20 : 40;
  const childPrice = adultPrice / 2;
  const total = adults * adultPrice + children * childPrice;
  const details = [
    ["lucide:calendar", "Date", format(date, "dd MMMM yyyy")],
    ["lucide:clock", "Duration", `${duration} min`],
    ["lucide:clock", "Time", format(new Date(`2000-01-01T${time}`), "hh:mm a")],
    ["lucide:users", "Participants", `Adults: ${adults}, Children: ${children}, Infants: ${infants}`],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <motion.form
        variants={page}
        initial="hidden"
        animate="show"
        onSubmit={(e) => {
          e.preventDefault();
          onConfirm(total);
        }}
        className="mx-auto w-full max-w-7xl px-6 lg:px-16 py-8 font-DmSans"
      >
        <motion.h1 variants={left} className="font-andalus text-3xl">Review your booking</motion.h1>
        <motion.p variants={left} className="mt-2 text-sm">Please check your details before confirming</motion.p>

        <motion.div variants={card} className="glass mt-6 rounded-2xl p-4">
          <motion.div variants={row}>
            <h2 className="text-lg font-bold">Camel Riding</h2>
            <p className="flex items-center gap-1 text-xs">
              <Icon icon="lucide:map-pin" /> Merzouga, Morocco
            </p>
          </motion.div>

          <div className="mt-4 space-y-2 border-t border-white/30 pt-4 text-sm">
            {details.map(([icon, label, value]) => (
              <motion.div key={label} variants={row} className="flex justify-between gap-4">
                <span className="flex items-center gap-2"><Icon icon={icon} /> {label}</span>
                <span className="text-[.8rem] font-semibold">{value}</span>
              </motion.div>
            ))}
          </div>

          <motion.div variants={row}>
            <h3 className="mt-5 text-sm font-bold">Price Details</h3>
            <div className="mt-2 flex justify-between text-sm">
              <span>Adults: {adults} × ${adultPrice}</span>
              <span>${adults * adultPrice}</span>
            </div>
            {children > 0 && (
              <div className="flex justify-between text-sm">
                <span>Children: {children} × ${childPrice}</span>
                <span>${children * childPrice}</span>
              </div>
            )}
          </motion.div>

          <motion.div variants={row} className="mt-4 flex justify-between border-t border-white/30 pt-4 font-bold">
            <span>Total Price</span>
            <motion.span variants={pop} className="text-2xl">${total}</motion.span>
          </motion.div>
        </motion.div>

        <motion.div variants={card} className="glass mt-6 rounded-2xl p-6">
          <h2 className="font-bold">Lead Guest Details</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {fields.map(({ key, label, type, placeholder }) => (
              <motion.label
                key={key}
                variants={row}
                className={`text-xs font-bold ${key === "phone" ? "md:col-span-2" : ""}`}
              >
                {label} *
                <input
                  required
                  type={type}
                  placeholder={placeholder}
                  value={guest[key]}
                  onChange={(e) => onGuestChange({ ...guest, [key]: e.target.value })}
                  className="mt-1 w-full rounded-md border border-white/30 bg-white/30 p-3 text-base font-normal outline-none transition focus:border-gold focus:bg-white/50 focus:ring-2 focus:ring-gold/50"
                />
              </motion.label>
            ))}
          </div>
        </motion.div>

        <motion.div variants={left} className="mt-6 flex justify-between">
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
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer rounded-md bg-brown px-8 py-3 text-sm font-bold text-gold"
          >
            Confirm
          </motion.button>
        </motion.div>
      </motion.form>
    </MotionConfig>
  );
}