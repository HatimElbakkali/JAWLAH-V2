import { useEffect, useRef } from "react";
import { format } from "date-fns";
export type Confirmation = { reference: string; total: number };

type Props = {
  readonly confirmation: Confirmation;
  readonly date: Date;
  readonly time: string;
  readonly duration: number;
  readonly onClose: () => void;
};

export default function ConfirmModal({ confirmation, date, time, duration, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      className="glass m-auto w-[min(90vw,400px)] rounded-2xl p-8 text-center font-DmSans backdrop:bg-black/10 backdrop:backdrop-blur-md"
    >
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brown text-2xl text-white">✓</div>
      <h2 className="mt-4 text-xl font-bold">Booking Confirmed!</h2>
      <p className="mt-2 text-sm">
        Voucher reference: <strong>{confirmation.reference}</strong>
      </p>

      <div className="glass mt-4 space-y-1 rounded-xl p-4 text-left text-sm">
        <p><strong>Activity:</strong> Camel Riding</p>
        <p><strong>Date:</strong> {format(date, "dd MMMM yyyy")}</p>
        <p><strong>Time & Duration:</strong> {time} ({duration} min)</p>
        <p><strong>Total:</strong> ${confirmation.total}</p>
      </div>

      <button
        type="button"
        onClick={() => ref.current?.close()}
        className="mt-5 cursor-pointer rounded-md bg-brown px-6 py-3 text-sm font-bold text-white"
      >
        Close
      </button>
    </dialog>
  );
}