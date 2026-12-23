import { socials } from "../../data/footer";
import { Icon } from "@iconify/react";
const labelClass = "font-DmSans text-base font-semibold text-black/60 md:text-lg";

const inputClass =
  "font-DmSans font-semibold w-full border-b border-black/30 bg-transparent py-3 pr-12 text-xl text-black outline-none transition placeholder:text-black/30 focus:border-brown md:text-3xl";

const iconClass =
  "pointer-events-none absolute top-1/2 right-1 size-6 -translate-y-1/2 text-black md:size-7";

export default function MessageUS() {
  return (
    <section id="reach" className="mx-6 lg:mx-24 mt-10 overflow-hidden lg:mt-8">
      <div className="flex flex-col justify-around lg:flex-row">
        <div className="font-andalus mb-10 text-4xl lg:text-6xl xl:w-440 2xl:text-7xl">
          <h2>Message us</h2>
        </div>

        <div>
          <p className="font-DmSans text-xl 2xl:text-2xl">
            Fill in the information required in the form and we will get back to
            you. Or contact JAWLAH. via our social media channels.
          </p>

          <ul className="my-8 flex gap-2.5">
            {socials.map(([name, icon, href]) => (
              <li key={name}>
                <a
                  href={href}
                  aria-label={name}
                  className="grid size-12 place-items-center rounded-full! bg-brown text-gold lg:size-14"
                >
                  <Icon icon={icon} width="28" height="28" />
                </a>
              </li>
            ))}
          </ul>

          <p className="font-DmSans text-xl 2xl:text-2xl my-8">
            Your information will be kept private and confidential and will be
            used by JAWLAH only. Fields marked * must be completed before
            submitting. All details provided by you will be held by JAWLAH and
            used in accordance with our Privacy Policy.
          </p>

          <form
            method="post"
            id="contactForm"
            className="flex w-full max-w-xl flex-col gap-8 md:gap-10"
          >
            <div className="flex flex-col gap-1">
              <label htmlFor="name" className={labelClass}>
                Name*
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Name"
                  autoComplete="name"
                  className={inputClass}
                />
                <Icon
                  icon="ph:user-light"
                  aria-hidden="true"
                  className={iconClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="email" className={labelClass}>
                Email*
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email address"
                  autoComplete="email"
                  className={inputClass}
                />
                <Icon
                  icon="ph:envelope-simple-light"
                  aria-hidden="true"
                  className={iconClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="phone" className={labelClass}>
                Phone number*
              </label>
              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Phone number"
                  autoComplete="tel"
                  className={inputClass}
                />
                <Icon
                  icon="ph:phone-light"
                  aria-hidden="true"
                  className={iconClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="subject" className={labelClass}>
                Subject
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Subject"
                  className={inputClass}
                />
                <Icon
                  icon="ph:text-align-left-light"
                  aria-hidden="true"
                  className={iconClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="message" className={labelClass}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Type here.."
                className={`${inputClass} resize-y pr-0`}
              />
            </div>

            <div className="flex justify-center lg:block">
              <button
                type="submit"
                name="submit"
                id="submitBtn"
                className="font-DmSans  rounded-full bg-brown px-8 py-4 text-base font-semibold text-gold transition hover:opacity-90 sm:w-auto md:text-xl mb-20"
              >
                Send message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
