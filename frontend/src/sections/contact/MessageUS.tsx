import { socials } from "../../data/footer";
import { Icon } from "@iconify/react";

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
              <label htmlFor="name" className="label">
                Name*
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Name"
                  autoComplete="name"
                  className="input"
                />
                <Icon
                  icon="ph:user-light"
                  aria-hidden="true"
                  className="icon"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="label">
                Email*
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email address"
                  autoComplete="email"
                  className="input"
                />
                <Icon
                  icon="ph:envelope-simple-light"
                  aria-hidden="true"
                  className="icon"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="phone" className="label">
                Phone number*
              </label>
              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="Phone number"
                  autoComplete="tel"
                  className="input"
                />
                <Icon
                  icon="ph:phone-light"
                  aria-hidden="true"
                  className="icon"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="subject" className="label">
                Subject
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Subject"
                  className="input"
                />
                <Icon
                  icon="ph:text-align-left-light"
                  aria-hidden="true"
                  className="icon"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="message" className="label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Type here.."
                className="input resize-y pr-0"
              />
            </div>

            <div className="flex justify-center lg:block">
              <button
                type="submit"
                name="submit"
                id="submitBtn"
                className="font-DmSans rounded-full bg-brown px-8 py-4 text-base font-semibold text-gold transition hover:opacity-90 sm:w-auto md:text-xl mb-20"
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
