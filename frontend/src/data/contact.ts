import email from "../assets/icons/icon-email.png"
import location from "../assets/icons/icon-location.png"
import info from "../assets/icons/icon-info.png"

interface ContactInfo {
    id: number;
    icon: string;
    alt: string;
    title: string;
    description: string;
    link?: string;
    href?: string;
}

export const contactInfo: ContactInfo[] = [
  {
    id: 1,
    icon: email,
    alt: "Email icon",
    title: "E-mail us",
    description: "For bookings and adventure enquiries, contact",
    link: "jawlah.contact@gmail.com",
    href: "mailto:jawlah.contact@gmail.com",
  },
  {
    id: 2,
    icon: location,
    alt: "Location icon",
    title: "Find us",
    description: "Merzouga Desert,\nDrâa-Tafilalet Region, 52227 – Morocco",
  },
  {
    id: 3,
    icon: info,
    alt: "Info icon",
    title: "Info",
    description: "Company Registration: 80195520\nVAT: NL861584594B01\nBusiness Hours: Mon – Sat, 10:00 AM – 09:30 PM",
  },
];

interface Fields{
  name:string,
  type:string,
  label:string,
  placeholder:string,
  autoComplete?:string,
  icon:string,
}

export const fields:Fields[] = [
  { name: "name", type: "text", label: "Name*", placeholder: "Name", autoComplete: "name", icon: "ph:user-light" },
  { name: "email", type: "email", label: "Email*", placeholder: "Email address", autoComplete: "email", icon: "ph:envelope-simple-light" },
  { name: "phone", type: "tel", label: "Phone number*", placeholder: "Phone number", autoComplete: "tel", icon: "ph:phone-light" },
  { name: "subject", type: "text", label: "Subject", placeholder: "Subject", icon: "ph:text-align-left-light" },
];

