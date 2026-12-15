import NavBar from "../components/NavBar";
import groupPeopleCamelsDesert from "../assets/images/group-people-camels-desert.webp";
import Mountain from "../assets/images/Mountain.webp";
import Instagram from "../assets/icons/Instagram.png";
import Feacbook from "../assets/icons/facebook.svg";
import X from "../assets/icons/X.svg";
import youtube from "../assets/icons/Youtube.svg";
export default function Home() {
  return (
    <>
      <NavBar />

      <main className="relative h-screen">
        <img
          className="w-full h-full object-cover"
          src={groupPeopleCamelsDesert}
          alt=""
        />

        <div className="absolute inset-0 flex justify-center mt-38 px-4 lg:px-8">
          <h1 className="font-amiri font-bold text-nowrap text-[var(--color-gold)] font-[var(--font-title)] text-[clamp(4.5rem,13vw,22rem)] mix-blend-color-burn bg-[linear-gradient(110deg,var(--color-gold)_0%,var(--color-gold)_40%,#ffdd8b_50%,var(--color-gold)_60%,var(--color-gold)_100%)] bg-[length:250%_100%] bg-clip-text">
            JAWLAH<span className="dot-accent">.</span>
          </h1>
        </div>

        <img
          className="w-full absolute object-cover h-[55svh] bottom-0 object-top"
          src={Mountain}
          alt=""
        />

        <div className="absolute bottom-0 left-0 flex justify-center w-full mb-16">
          <a
            href="/tour"
            className="glass inline-block border border-[var(--glass-border-light)] rounded-[clamp(12px,1vw,16px)] bg-[var(--glass-background)] px-[clamp(1rem,calc(0.2rem+0.5vw),2rem)] py-[clamp(0.25rem,calc(0.5rem+1vw),0.5rem)] text-[var(--color-white)] font-[var(--font-text)] font-normal text-[clamp(1rem,calc(0.5rem+0.65vw),1.5rem)] no-underline shadow-[0_0_15px_var(--shadow-strong)] [backdrop-filter:blur(7.5px)] animate-[fadeInUp5_var(--animation-duration)_var(--ease-out)_forwards]"
          >
            Discover <span>JAWLAH.</span>
          </a>
        </div>
      </main>

      <footer className="absolute bottom-2 z-10 ml-8 lg:flex hidden gap-[5px]">
        <a href="/" className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center" aria-label="Instagram">
          <img
            className="social-icon"
            src={Instagram}
            alt="Instagram"
            loading="lazy"
          />
        </a>

        <a href="/" className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center" aria-label="Facebook">
          <img
            className="social-icon"
            src={Feacbook}
            alt="Facebook"
            loading="lazy"
          />
        </a>

        <a href="/" className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center" aria-label="Youtube">
          <img
            className="social-icon"
            src={youtube}
            alt="Youtube"
            loading="lazy"
          />
        </a>

        <a href="/" className="glass rounded-lg size-[clamp(38px,2.8vw,58px)] flex justify-center items-center" aria-label="X (Twitter)">
          <img
            className="size-[clamp(27px,2vw,45px)]"
            src={X}
            alt="X"
            loading="lazy"
          />
        </a>
      </footer>
    </>
  );
}
