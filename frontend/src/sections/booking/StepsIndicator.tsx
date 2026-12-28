import { Fragment } from "react";
import { Icon } from "@iconify/react";
import { steps } from "../../data/booking";

export default function StepsIndicator({ current = 2 }) {
  return (
    <div className="relative z-1 mt-34 py-4 md:mt-32">
      <div className="mx-auto flex max-w-(--container) items-center justify-center gap-1 px-3 sm:gap-2 lg:gap-3 lg:px-6">
        {steps.map((title, index) => {
          const step = index + 1;
          const done = step < current;
          const active = step === current;
          const filled = index > 0 && step <= current;

          return (
            <Fragment key={title}>
              {index > 0 && (
                <div className="relative h-0.5 min-w-2 max-w-17.5 flex-1 overflow-hidden rounded-full bg-black/8">
                  <span
                    className={`absolute inset-y-0 left-0 bg-linear-to-r from-gold via-[#f4deb2] to-gold bg-size-[250%_100%] transition-[width] duration-450 ${
                      filled
                        ? "w-[calc(100%+10px)] animate-connector-gradient shadow-[0_0_6px_rgba(199,164,94,.6),0_0_12px_rgba(199,164,94,.45),0_0_20px_rgba(199,164,94,.25)]"
                        : "w-0"
                    }`}
                  />
                  {filled && (
                    <span className="absolute top-0 left-[-40%] h-full w-[35%] animate-connector-shine bg-linear-to-r from-transparent via-white/80 to-transparent" />
                  )}
                </div>
              )}

              <div className="flex shrink-0 items-center gap-1.5 lg:gap-2">
                <div
                  className={`glass flex size-6.5 shrink-0 items-center justify-center rounded-full text-[0.78rem] font-bold text-black shadow-[0_0_12px_rgba(0,0,0,0.3)] transition-all duration-200 ${
                    done || active ? "animate-step-pop" : ""
                  }`}
                >
                  {done ? (
                    <Icon icon="lucide:check" width={14} height={14} className="[&_path]:stroke-3" />
                  ) : (
                    step
                  )}
                </div>
                <span
                  className={`font-DmSans text-[0.75rem] font-bold lg:text-[0.82rem] ${
                    active ? "" : "sr-only lg:not-sr-only"
                  }`}
                >
                  {title}
                </span>
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}