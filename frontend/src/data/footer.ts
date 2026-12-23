export const socials: [name: string, icon: string, href: string][] = [
  ["X", "ri:twitter-x-fill", "#"],
  ["Instagram", "ri:instagram-line", "#"],
  ["YouTube", "ri:youtube-fill", "#"],
  ["Facebook", "akar-icons:facebook-fill", "#"],
];

type Contact = {
  icon: string;
  text: string;
  href?: string;
  width?: string;
  height?: string;
};

export const contacts: Contact[] = [
  {
    icon: "andrsrxn:mail",
    text: "jawlah.contact@gmail.com",
    href: "mailto:jawlah.contact@gmail.com",
    width: "18",
    height: "18",
  },
  {
    icon: "ph:phone",
    text: "+212 6 00 00 00 00",
    href: "tel:+212600000000",
    width: "19",
    height: "19",
  },
  {
    icon: "akar-icons:location",
    text: "Erg Chebbi, Merzouga Desert,\nDrâa-Tafilalet Region,\n52227 - Morocco",
    width: "18",
    height: "18",
  },
];