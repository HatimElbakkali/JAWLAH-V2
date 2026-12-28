export const steps: string[] = [
  "Activity",
  "Date",
  "Duration",
  "Time",
  "Participants",
  "Review",
];

interface Options {
  minutes: number;
  label: string;
  text: string;
  price: number;
}

export const options: Options[] = [
  {
    minutes: 30,
    label: "Short & sweet",
    text: "Perfect for a quick desert experience",
    price: 20,
  },
  {
    minutes: 60,
    label: "Full experience",
    text: "More time to enjoy the desert",
    price: 40,
  },
];

export type Participants = {
  adults: number;
  children: number;
  infants: number;
};

interface Rows {
  key: keyof Participants;
  label: string;
  age: string;
}

export const rows: Rows[] = [
  { key: "adults", label: "Adults", age: "(12+ years)" },
  { key: "children", label: "Children", age: "(6 – 11 years)" },
  { key: "infants", label: "Infants", age: "(0 – 5 years) Unpaid" },
];

export type Guest = { name: string; email: string; phone: string };

interface Fields {
  key: keyof Guest;
  label: string;
  type: string;
  placeholder: string;
}

export const fields: Fields[] = [
  {
    key: "name",
    label: "Full Name",
    type: "text",
    placeholder: "e.g. Sarah Jenkins",
  },
  {
    key: "email",
    label: "Email Address",
    type: "email",
    placeholder: "e.g. sarah@example.com",
  },
  {
    key: "phone",
    label: "Phone Number (WhatsApp)",
    type: "tel",
    placeholder: "e.g. +1 555-019-2834",
  },
];


export const items:string[][] = [
  ["lucide:clock", "Free Cancellation", "Up to 24h in advance"],
  ["lucide:circle-plus", "Best Price Guarantee", "No hidden fees"],
  ["lucide:zap", "Instant Confirmation", "Book in seconds"],
  ["lucide:headset", "24/7 Support", "We're here to help"],
];