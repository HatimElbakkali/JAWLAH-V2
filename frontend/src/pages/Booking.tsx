import StepsIndicator from "../sections/booking/StepsIndicator";
import DateStep from "../sections/booking/DateStep";
import DurationStep from "../sections/booking/DurationStep";
import { useState } from "react";
import TimeStep from "../sections/booking/TimeStep";
import ParticipantsStep from "../sections/booking/ParticipantsStep";
import ReviewStep from "../sections/booking/ReviewStep";
import type{Participants, Guest} from "../data/booking"
import ConfirmModal, {
  type Confirmation,
} from "../sections/booking/ConfirmModal";
import { useNavigate } from "react-router-dom";
import BookingFooter from "../sections/booking/BookingFooter"

export default function Booking() {
  const [current, setCurrent] = useState(2);
  const [date, setDate] = useState<Date>();
  const [duration, setDuration] = useState<number>();
  const [time, setTime] = useState<string>();
  const [participants, setParticipants] = useState<Participants>({
    adults: 1,
    children: 0,
    infants: 0,
  });
  const [guest, setGuest] = useState<Guest>({ name: "", email: "", phone: "" });
  const [confirmation, setConfirmation] = useState<Confirmation>();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-svh flex-col">
      <StepsIndicator current={current} />
      {current === 2 && (
        <DateStep
          date={date}
          onChange={(d) => {
            setDate(d);
            setTime(undefined);
          }}
          onBack={() => navigate("/tour")}
          onNext={() => setCurrent(3)}
        />
      )}
      {current === 3 && (
        <DurationStep
          duration={duration}
          onChange={setDuration}
          onBack={() => setCurrent(2)}
          onNext={() => setCurrent(4)}
        />
      )}
      {current === 4 && date && duration && (
        <TimeStep
          date={date}
          duration={duration}
          time={time}
          onChange={setTime}
          onBack={() => setCurrent(3)}
          onNext={() => setCurrent(5)}
        />
      )}
      {current === 5 && (
        <ParticipantsStep
          value={participants}
          onChange={setParticipants}
          onBack={() => setCurrent(4)}
          onNext={() => setCurrent(6)}
        />
      )}
      {current === 6 && date && duration && time && (
        <ReviewStep
          date={date}
          duration={duration}
          time={time}
          participants={participants}
          guest={guest}
          onGuestChange={setGuest}
          onBack={() => setCurrent(5)}
          onConfirm={(total) => {
            setConfirmation({
              reference: `JWL-${Date.now().toString(36).toUpperCase()}`,
              total,
            });
          }}
        />
      )}
      {confirmation && date && time && duration && (
        <ConfirmModal
          confirmation={confirmation}
          date={date}
          time={time}
          duration={duration}
          onClose={() => {
            setConfirmation(undefined);
            setDate(undefined);
            setDuration(undefined);
            setTime(undefined);
            setParticipants({ adults: 1, children: 0, infants: 0 });
            setGuest({ name: "", email: "", phone: "" });
            setCurrent(2);
          }}
        />
      )}
      <BookingFooter />
    </div>
  );
}
