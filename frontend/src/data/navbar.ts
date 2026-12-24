export interface NavLinkItem{
    id: number,
    label: string,
    path: string
}

export const NavLinks:NavLinkItem[] = [
    {id:1, label: "Home", path:"/"},
    {id:2, label: "Tour", path:"/tour"},
    {id:3, label: "Booking", path:"/booking"},
    {id:5, label: "Contact us", path:"/contact"},
    {id:4, label: "About us", path:"/about"},
];