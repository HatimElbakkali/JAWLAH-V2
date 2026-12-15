import { useState } from "react";
import LogoJawlah from "../assets/logos/JawlahV2.webp";
import { NavLinks } from "../data/navLinks.ts";
import { NavLink } from "react-router-dom";

export default function NavBar() {
  const [openNavToggle, setOpenNavToggle] = useState<boolean>(false);
  return (
    <header className="absolute top-0 left-0 z-10  inset-x-0 grid lg:grid-cols-3 lg:mx-8 mx-4 mt-8 lg:mt-0 grid-cols-2 h-19 items-start">
      <div className="glass flex h-14 w-14 items-center justify-center rounded-full lg:h-19 lg:w-28 lg:rounded-t-none lg:rounded-b-4xl">
        <NavLink to="/">
          <img
            className="size-12 lg:size-20 object-contain"
            fetchPriority="high"
            src={LogoJawlah}
            alt="Jawlah"
          />
        </NavLink>
      </div>

      <nav aria-label="Main navigation">
        <button
          aria-label="Toggle navigation menu"
          type="button"
          className="relative z-1001 glass flex h-14 w-14 flex-col items-center justify-center justify-self-end gap-1.5 rounded-full lg:hidden"
          onClick={() => setOpenNavToggle((prev) => !prev)}
        >
          <div className="bar" />
          <div className="bar" />
        </button>

        {openNavToggle && (
          <>
            <div
              className="fixed inset-0 z-99 bg-black/40 backdrop-blur-[5px]"
              onClick={() => setOpenNavToggle(false)}
              aria-hidden="true"
            />

            <div className="glass fixed top-0 right-0 z-999 flex h-dvh w-57.5 flex-col items-start rounded-none border-none px-6 pt-32 pb-20 shadow-[0_0_8px_rgba(0,0,0,0.493)]">
              {NavLinks.map((link) => (
                <NavLink
                  key={link.id}
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `block whitespace-nowrap font-['Andalus'] text-[2rem] font-thin transition-colors duration-500 ${
                      isActive ? "text-[#9e8a45]" : "text-white"
                    }`
                  }
                  onClick={() => setOpenNavToggle(false)}
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="mt-13 flex flex-col gap-2 font-[DM_Sans,sans-serif]">
                <a
                  href="mailto:jawlah.contact@gmail.com"
                  className="font-text text-[0.95rem] font-medium text-[#9e8a45] underline transition-colors duration-300"
                >
                  jawlah.contact@gmail.com
                </a>
                <a
                  href="tel:+212600000000"
                  className="font-text text-[0.95rem] font-medium text-[#9e8a45] underline transition-colors duration-300"
                >
                  +212 6 00 00 00 00
                </a>
                <p className="font-text mt-2 text-[0.85rem] leading-normal text-white">
                  Erg Chebbi, Merzouga Desert,
                  <br />
                  Drâa-Tafilalet Region,
                  <br />
                  52227 - Morocco
                </p>
              </div>
            </div>
          </>
        )}

        <div className="glass hidden lg:block lg:h-19 lg:w-fit lg:justify-self-center lg:rounded-b-[128px] lg:px-10">
          <ul className="hidden lg:flex h-full items-center gap-6">
            {NavLinks.map((link) => (
              <li key={link.id}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `inline-block font-amiri text-[23px] whitespace-nowrap pb-5 transition-all duration-300 hover
  ${isActive ? "text-[#9e8a45]" : "text-white"}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div />
    </header>
  );
}
