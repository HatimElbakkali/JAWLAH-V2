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