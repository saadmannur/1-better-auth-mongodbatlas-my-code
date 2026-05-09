import Link from 'next/link';
import React from 'react';

const NavMiddleLinks = () => {
    const links = <>
        <div><Link href={"/"}>Home</Link></div>
        <div><Link href={"/about"}>About</Link></div>
        <div><Link href={"/dashboard"}>Dashboard</Link></div>
    </>
    return links
};

export default NavMiddleLinks;