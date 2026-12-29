export interface NavLinkItem{
    id: number,
    label: string,
    path: string
}

export const NavLinksPC:NavLinkItem[] = [
    {id:1, label: "Home", path:"/"},
    {id:2, label: "Tour", path:"/tour"},
    {id:3, label: "Booking", path:"/booking"},
    {id:4, label: "Contact us", path:"/contact"},
    {id:5, label: "About us", path:"/about"},
];

export const NavLinksMB:NavLinkItem[] = [
    {id:1, label: "Home", path:"/"},
    {id:2, label: "Tour", path:"/tour"},
    {id:3, label: "Booking", path:"/booking"},
    {id:4, label: "Contact us", path:"/contact"},
    {id:5, label: "About us", path:"/about"},
];