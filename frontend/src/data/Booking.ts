import camel from "../assets/images/Camel.webp";
import quad from "../assets/images/men-Quad-Bike.webp";
import safety from "../assets/Icons/Safety.svg";
import desertArea from "../assets/Icons/Desert-Area.svg";
import duration from "../assets/icons/duration-outline.svg";
import localExperience from "../assets/Icons/local-experience.svg";

export interface TourImage {
  id: number;
  src: string;
  title: string;
  className: string;
  alt: string;
}

export const tourImages: TourImage[] = [
  {
    id: 1,
    src: camel,
    title: "Camel",
    className: "rounded-tl-[56px] md:rounded-tl-[128px] w-[100%] lg:w-[90%]",
    alt: "Camel"
  },
  {
    id: 2,
    src: quad,
    title: "Quad",
    className: "rounded-br-[56px] md:rounded-br-[128px] w-[100%] lg:w-[90%]",
    alt: "Man on a quad bike"
  },
];

export interface Feature {
  id: number;
  src: string;
  title: string;
  desc: string;
  alt: string;
}

export const features: Feature[] = [
  {
    id: 1,
    src: safety,
    title: "Comfort & Safety",
    desc: "Enjoy a smooth and relaxing camel ride with a strong focus on comfort and safety throughout the experience.",
    alt: "Safety icon",
  },
  {
    id: 2,
    src: desertArea,
    title: "Authentic Desert Area",
    desc: "Carefully selected desert locations that offer silence, beauty, and a true connection with nature.",
    alt: "Desert area icon",
  },
  {
    id: 3,
    src: duration,
    title: "Flexible Ride Duration",
    desc: "Choose the ride duration that suits you, whether a short sunset ride or a longer desert experience.",
    alt: "Duration icon",
  },
  {
    id: 4,
    src: localExperience,
    title: "Local Experience",
    desc: "Guided by local experts who understand the desert, its culture, and traditions.",
    alt: "Local experience icon",
  },
];

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "I booked my flight via JAWLAH and everything was smooth and fast. I loved the ease of choosing the flight and paying, and everything was done without any problems. I will definitely use the service again!",
    author: "Rachid Elbakkali",
  },
  {
    id: 2,
    quote:
      "With JAWLAH my experience on a tour beyond beauty was unforgettable! It saved me a lot of time and effort booking, and everything was wonderfully organized. I felt comfortable and enjoyed every moment in the desert. I will definitely repeat the experience.",
    author: "James",
  },
];