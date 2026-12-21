import { Icon } from "@iconify/react";
import desertEmpty from "../assets/images/desertEmpty.webp";

export default function Contact() {
  return (
    <section className="h-svh bg-bg">
      <div className="relative h-[70svh] lg:h-full overflow-hidden rounded-br-[56px] lg:rounded-br-[128px]">
        <img
          className="h-full w-full object-cover object-center"
          src={desertEmpty}
          alt=""
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex items-center justify-center px-0 lg:justify-end lg:pr-[16vw]">
          <div className="flex flex-col items-start pt-18 text-left text-white">
            <h1 className="font-andalus text-4xl leading-none lg:text-[7vw]">
              Contact
            </h1>
            <p className="mt-2 max-w-xs font-DmSans text-[14px] leading-relaxed lg:mt-[1.5vw] lg:max-w-[21vw] lg:text-[1.3vw]">
              What are you waiting for? Let's build your Journey together.
            </p>
            <a
              href="#contact99"
              aria-label="Go to contact form"
              className="mt-10 lg:mt-[2vw]"
            >
              <Icon
                icon="ph:arrow-down-light"
                className="size-12 lg:size-[3.5vw]"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}