import { useEffect } from "react";
import { Icon } from "@iconify/react";
import { animate, motion, MotionConfig, useMotionValue, useTransform, type Variants} from "framer-motion";
import LogoJawlah from "../assets/logos/Jawlah.webp";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

const statusConfig: Record<
  BookingStatus,
  { label: string; icon: string; className: string }
> = {
  pending: {
    label: "Pending",
    icon: "ph:clock-light",
    className: "border-amber-700/40 bg-amber-100 text-amber-800",
  },
  confirmed: {
    label: "Confirmed",
    icon: "ph:check-circle-light",
    className: "border-emerald-700/40 bg-emerald-100 text-emerald-800",
  },
  completed: {
    label: "Completed",
    icon: "ph:seal-check-light",
    className: "border-sky-700/40 bg-sky-100 text-sky-800",
  },
  cancelled: {
    label: "Cancelled",
    icon: "ph:x-circle-light",
    className: "border-red-700/40 bg-red-100 text-red-800",
  },
};

// Static daba: beddel l9ima bach tchof kol status
const status: BookingStatus = "confirmed";
const totalPrice = 400;

const labelClass =
  "font-inter text-[clamp(0.6rem,0.7vw,0.75rem)] font-semibold uppercase tracking-[0.18em] text-[#6b5a3a]";

const valueClass =
  "font-inter mt-1 text-[clamp(0.95rem,1.2vw,1.25rem)] leading-snug text-[#231709] wrap-break-word";

const ticket: Variants = {
  hidden: { opacity: 0, y: -80, rotate: -2 },
  show: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 16,
      when: "beforeChildren",
      delayChildren: 0.25,
      staggerChildren: 0.1,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const badge: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
};

const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, ease } },
};

function AnimatedPrice({ value }: { readonly value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => `$${Math.round(v)}`);

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.6,
      delay: 1.1,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [count, value]);

  return <motion.span>{rounded}</motion.span>;
}

export default function BookingTicket() {
  const s = statusConfig[status];
  const canCancel = status === "pending" || status === "confirmed";

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex min-h-svh flex-col items-center justify-center gap-4 bg-[#b2ae86] px-4 py-3 sm:py-4">
        <div className="w-full max-w-[min(460px,92vw)] drop-shadow-[0_12px_24px_rgba(0,0,0,0.2)]">
          <motion.article
            className="bg-[#fdfaf3] px-[clamp(1rem,5vw,2rem)] pt-3 pb-[clamp(3.5rem,9svh,5rem)]"
            style={{
              borderRadius: "16px 16px 0 0",
              clipPath:
                "polygon(0 0, 100% 0, 100% calc(100% - 28px), 91.6% 100%, 83.3% calc(100% - 28px), 75% 100%, 66.6% calc(100% - 28px), 58.3% 100%, 50% calc(100% - 28px), 41.6% 100%, 33.3% calc(100% - 28px), 25% 100%, 16.6% calc(100% - 28px), 8.3% 100%, 0 calc(100% - 28px))",
            }}
            variants={ticket}
            initial="hidden"
            animate="show"
          >
            <header className="flex flex-col items-center text-center">
              <motion.div
                className="flex w-full items-center justify-center gap-2"
                variants={item}
              >
                <motion.span
                  className="h-px flex-1 origin-right bg-gold/70"
                  aria-hidden="true"
                  variants={lineGrow}
                />
                <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
                <img
                  src={LogoJawlah}
                  alt="Jawlah"
                  className="h-[clamp(4rem,12svh,7rem)] w-auto object-contain"
                />
                <span className="size-1 rounded-full bg-gold" aria-hidden="true" />
                <motion.span
                  className="h-px flex-1 origin-left bg-gold/70"
                  aria-hidden="true"
                  variants={lineGrow}
                />
              </motion.div>

              <motion.p
                className="font-inter mt-1 text-[clamp(0.6rem,0.7vw,0.75rem)] font-semibold tracking-[0.35em] text-[#6b5a3a] uppercase"
                variants={item}
              >
                Tour
              </motion.p>

              <motion.h1
                className="font-andalus mt-1 text-[clamp(1.75rem,4.5svh,3rem)] leading-tight text-[#231709]"
                variants={item}
              >
                Camel Riding
              </motion.h1>

              <motion.span
                className={`font-DmSans mt-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[clamp(0.7rem,0.8vw,0.85rem)] font-semibold tracking-wide ${s.className}`}
                variants={badge}
                role="status"
              >
                <Icon icon={s.icon} className="size-4" aria-hidden="true" />
                {s.label}
              </motion.span>
            </header>

            <motion.div
              className="mt-[clamp(0.75rem,2.5svh,1.25rem)] rounded-xl border border-gold/40 bg-[#f2ebdf] px-4 py-[clamp(0.6rem,2svh,1rem)] text-center"
              variants={item}
            >
              <p className={labelClass}>Booking Reference</p>
              <p className="font-inter mt-1 text-[clamp(1.05rem,3.2svh,1.9rem)] font-semibold tracking-wide text-[#231709]">
                JWL-2026-00125
              </p>
            </motion.div>

            <div className="mt-[clamp(1rem,3svh,1.5rem)]">
              <motion.div
                className="grid grid-cols-2 divide-x divide-gold/40 pb-[clamp(0.75rem,2.2svh,1.25rem)]"
                variants={item}
              >
                <div className="pr-3 sm:pr-5">
                  <p className={labelClass}>Customer name</p>
                  <p className={valueClass}>Hatim Elbakkali</p>
                </div>
                <div className="pl-3 sm:pl-5">
                  <p className={labelClass}>Date</p>
                  <p className={valueClass}>05 Jan 2027</p>
                </div>
              </motion.div>

              <hr className="border-gold/40" />

              <motion.div
                className="grid grid-cols-2 divide-x divide-gold/40 pt-[clamp(0.75rem,2.2svh,1.25rem)]"
                variants={item}
              >
                <div className="pr-3 sm:pr-5">
                  <p className={labelClass}>Location</p>
                  <p className={valueClass}>Merzouga Desert</p>
                </div>
                <div className="pl-3 sm:pl-5">
                  <p className={labelClass}>Guests</p>
                  <p className={valueClass}>02 persons</p>
                </div>
              </motion.div>
            </div>

            <div
              className="-mx-2 mt-[clamp(1.25rem,4svh,2.5rem)] border-t-2 border-dashed border-gold/60"
              aria-hidden="true"
            />

            <motion.footer
              className="mt-[clamp(1.25rem,4svh,2.5rem)] flex items-center justify-between"
              variants={item}
            >
              <div>
                <p className={labelClass}>Total price</p>
                <motion.span
                  className="mt-2 block h-0.5 w-12 origin-left bg-gold"
                  aria-hidden="true"
                  variants={lineGrow}
                />
              </div>
              <p
                className={`font-andalus text-[clamp(2rem,5.5svh,3.25rem)] ${
                  status === "cancelled"
                    ? "text-[#231709]/50 line-through"
                    : "text-[#231709]"
                }`}
              >
                <AnimatedPrice value={totalPrice} />
              </p>
            </motion.footer>
          </motion.article>
        </div>

        {canCancel && (
          <motion.button
            type="button"
            className="font-DmSans inline-flex items-center gap-2 rounded-lg border border-[#6b2a2a] px-5 py-2 text-[clamp(0.8rem,0.9vw,0.95rem)] font-medium text-[#6b2a2a] transition-colors hover:bg-[#6b2a2a] hover:text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.4, ease }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon icon="ph:x-circle-light" className="size-4" aria-hidden="true" />
            Cancel Booking
          </motion.button>
        )}
      </main>
    </MotionConfig>
  );
}