import { Icon } from "@iconify/react";
import { motion, type Variants } from "framer-motion";
import { Link } from "react-router-dom";

type Props = {
  readonly variants: Variants;
  readonly className?: string;
  readonly onClick?: () => void;
};

export default function TrackBookingButton({
  variants,
  className,
  onClick,
}: Props) {
  return (
    <motion.div variants={variants} className={className}>
      <Link
        to="/trackBooking"
        onClick={onClick}
        className="group relative flex cursor-pointer touch-manipulation items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full border border-[#ffe9a8]/60 bg-linear-to-b from-[#fff1c4]/45 via-[#e5b84f]/40 to-[#c7962f]/55 px-3 py-2.5 text-white shadow-[inset_0_1px_2px_rgba(255,255,255,0.6),0_4px_16px_rgba(199,150,47,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),0_6px_22px_rgba(230,180,70,0.55)] focus-visible:outline-2 focus-visible:outline-gold active:scale-95 sm:px-5"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-linear-to-r from-transparent via-white/45 to-transparent transition-[left] duration-700 group-hover:left-[130%] group-active:left-[130%]"
        />
        <Icon
          icon="lucide:ticket"
          className="size-5 transition-transform duration-300 group-hover:-rotate-12"
        />
        <span className="font-andalus text-[18px] tracking-wide lg:text-base">
          Track Booking
        </span>
      </Link>
    </motion.div>
  );
}
