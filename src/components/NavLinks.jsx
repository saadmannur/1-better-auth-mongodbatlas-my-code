import Link from 'next/link';
import React from 'react';

const NavLinks = () => {
    const links = <>
        <div><Link href={"/"}>Home</Link></div>
        <div><Link href={"/auth/singup"}>SignUp</Link></div>

    </>
    return links
};

export default NavLinks;