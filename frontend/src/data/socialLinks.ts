import instagramIcon from "../assets/icons/Instagram.svg";
import facebookIcon from "../assets/icons/facebook.svg";
import xIcon from "../assets/icons/X.svg";
import youtubeIcon from "../assets/icons/Youtube.svg";

export interface SocialIcon {
  id: number;
  label: string;
  src: string;
  path: string,
  cls: string;
  alt: string
}

export const socialLinks: SocialIcon[] = [
  { id: 1, label: "Instagram", src: instagramIcon, path:"/", cls: "w-[clamp(32px,2.4vw,50px)] h-[clamp(32px,2.4vw,50px)]", alt:"Instagram" },
  { id: 2, label: "Facebook", src: facebookIcon, path:"/", cls: "w-[clamp(32px,2.4vw,50px)] h-[clamp(32px,2.4vw,50px)]", alt:"Facebook" },
  { id: 3, label: "YouTube", src: youtubeIcon, path:"/", cls: "w-[clamp(32px,2.4vw,50px)] h-[clamp(32px,2.4vw,50px)]", alt:"YouTube" },
  { id: 4, label: "X (Twitter)", src: xIcon, path:"/", cls: "size-[clamp(27px,2vw,45px)]", alt:"X (Twitter)" },
];
