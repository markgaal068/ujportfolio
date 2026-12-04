"use client";

import Link from "next/link";
import {usePathname} from "next/navigation"


const links = [
    {
        name: "főoldal",
        path: "/",
    },
    {
        name: "díjszabás",
        path: "/prices",
    },
    {
        name: "önéletrajz",
        path: "/resume",
    },
    {
        name: "oktatás",
        path: "/oktatas"
    },
    {
        name: "kapcsolat",
        path: "/contact",
    },
]

const Nav = () => {
    const pathname = usePathname();

    return <nav className="flex gap-8">
        {links.map((link, index) =>{
            return <Link href={link.path} key={index} className={`${(link.path === pathname || (link.path !== "/" && pathname.startsWith(link.path + "/"))) && "text-accent border-b-2 border-accent"} capitalize font-medium hover:text-accent transition-all`}>{link.name}</Link>
        })}
    </nav>
};

export default Nav;