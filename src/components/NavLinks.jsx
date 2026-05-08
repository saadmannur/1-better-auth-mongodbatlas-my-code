"use client"
import { signOut, useSession } from '@/lib/auth-client';
import { Button, Spinner } from '@heroui/react';
import Link from 'next/link';
import React from 'react';

const NavLinks = () => {

    const { data, isPending } = useSession();

    if (isPending) {
        return (<div className="flex flex-col items-center gap-2">
            <Spinner size="lg" />
            <span className="text-xs text-muted">Large</span>
        </div>)
    }
    console.log("data from sign in",data);
    const user = data?.user;
    // console.log(user);


    const links = <>
        <div><Link href={"/"}>Home</Link></div>
        <div>
            {
                user ?
                    <div className='flex gap-5 justify-center items-center'>
                        <p>Welcome {user.name}</p>
                        <Button variant='primary'
                            onClick={() => signOut() }
                        >Sing Out</Button>
                    </div> :

                    <div className='flex justify-center items-center gap-5'>
                        <div><Link href={"/auth/signin"}>SignIn</Link></div>
                        <div><Link href={"/auth/singup"}>SignUp</Link></div>
                    </div>
            }
        </div>

    </>
    return links
};

export default NavLinks;