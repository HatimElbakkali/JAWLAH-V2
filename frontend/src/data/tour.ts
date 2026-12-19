export interface TourActivity {
  id: number;
  title: string;
  separator: string;
}

export const tourActivities: TourActivity[] = [
  { id: 1, title: "Camel Riding", separator: "·" },
  { id: 2, title: "Quad Biking", separator: "·" },
  { id: 3, title: "Sandboarding", separator: "·" },
  { id: 4, title: "4x4 Desert Safari", separator: "" },
];

// Ticker Features
export interface TickerFeature {
  id: number;
  text: string;
}

export const tickerFeatures: TickerFeature[] = [
  { id: 1, text: "Easy & Fast Booking" },
  { id: 2, text: "Comfort & Safety" },
  { id: 3, text: "Local Expert Guides" },
  { id: 4, text: "Authentic Locations" },
  { id: 5, text: "Flexible Ride Duration" },
  { id: 6, text: "Best Price Guarantee" },
];

export const duplicatedTickerFeatures: TickerFeature[] = [
  ...tickerFeatures,
  ...tickerFeatures,
];

// Tour Types
export interface Tour {
  id: number;
  slug: string;
  title: string;
  icon: string;
  description: string;
  image: string;
  location: string;
  duration: string;
  audience: string;
  guide: string;
  price: string;
}

export interface TourPackage extends Omit<Tour, "icon"> {
  subtitle: string;
}

// Images
import camelImage from "../assets/images/Camel-Riding.webp";
import quadImage from "../assets/images/Quad-bike.webp";
import sandboardingImage from "../assets/images/Sandbording.webp";
import desertCarImage from "../assets/images/car-4.webp";
import desertPackageImage from "../assets/images/pack.webp";

// Icons
import camelIcon from "../assets/icons/camel.png";
import quadIcon from "../assets/icons/Quad-bike.png";
import sandboardingIcon from "../assets/icons/Sandbording.png";
import desertCarIcon from "../assets/icons/Car-4-desert.png";

// Icons Detaills
import location from "../../src/assets/icons/placeholder.png"
import duration from "../../src/assets/icons/duration.png"
import audience from "../../src/assets/icons/group.png"
import guide from "../../src/assets/icons/guid.png"
import price from "../../src/assets/icons/money.png"

export type TourDetailKey =
  | "location"
  | "duration"
  | "audience"
  | "guide"
  | "price";

export const tourDetails:{ icon: string; key: TourDetailKey }[] = [
  { icon: location, key: "location" },
  { icon: duration, key: "duration" },
  { icon: audience, key: "audience" },
  { icon: guide, key: "guide" },
  { icon: price, key: "price" },
] as const;

// Constants
const LOCATION = "Merzouga, Morocco";

// Tours Data
export const tours: Tour[] = [
  {
    id: 1,
    slug: "camel-riding",
    title: "Camel Riding",
    icon: camelIcon,
    description:
      "Enjoy a peaceful ride through the golden dunes and experience authentic desert life.",
    image: camelImage,
    location: LOCATION,
    duration: "Up to 1 hour",
    audience: "Suitable for all ages",
    guide: "Accompanied by a guide",
    price: "30 minute - 20.00$ ~ Price varies by duration",
  },
  {
    id: 2,
    slug: "quad-bike",
    title: "Quad Bike",
    icon: quadIcon,
    description:
      "Feel the adrenaline as you explore the desert on powerful quad bikes.",
    image: quadImage,
    location: LOCATION,
    duration: "Up to 1 hour",
    audience: "Suitable for adults only",
    guide: "Self-drive or professional driver",
    price: "30 minute - 25.00$ ~ Price varies by duration",
  },
  {
    id: 3,
    slug: "sandboarding",
    title: "Sandboarding",
    icon: sandboardingIcon,
    description:
      "Slide down the dunes and enjoy a fun, thrilling desert activity.",
    image: sandboardingImage,
    location: LOCATION,
    duration: "Up to 1 hour",
    audience: "Suitable for adults only",
    guide: "Accompanied by a guide",
    price: "30 minute - 10.00$ ~ Price varies by duration",
  },
  {
    id: 4,
    slug: "car-4x4-desert",
    title: "Car 4x4 Desert",
    icon: desertCarIcon,
    description:
      "Feel the adrenaline as you conquer the desert dunes in a powerful 4x4 vehicle.",
    image: desertCarImage,
    location: LOCATION,
    duration: "Up to 1 hour",
    audience: "Suitable for all ages",
    guide: "Self-drive or professional driver",
    price: "30 minute - 40.00$ ~ Price varies by duration",
  },
];

// Tour Package Data
export const desertAdventurePackage: TourPackage = {
  id: 1,
  slug: "desert-adventure-pack",
  title: "Desert Adventure Pack",
  subtitle: "The Desert Trilogy",
  description:
    "Enjoy a complete desert experience that blends relaxation and adventure in one journey. Start with a peaceful Camel Riding tour across the golden dunes, guided by an expert who introduces you to the beauty of the desert. Then enjoy an exciting Quad Bike ride, where you can drive yourself or ride with a professional driver for a safe and thrilling experience. Finish your adventure with Sandboarding, sliding down the dunes and enjoying pure fun in the heart of the desert.",
  image: desertPackageImage,
  location: LOCATION,
  duration: "Up to 1 hour",
  audience: "Suitable for adults only",
  guide: "Self-drive or professional driver, accompanied by a guide",
  price: "60.00$ per person ~ Up to 20 minutes per activity",
};