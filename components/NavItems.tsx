"use client"
import React from 'react'
import Link from 'next/link'
import { useParams, usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItemsData = [
    { name: 'Home', href: '/' },
    { name: 'Companions', href: '/companions' },
    { name: 'My Journey', href: '/my-journey' },
];

const NavItems = () => {
    const pathname = usePathname();

  return (
    <nav className='flex items-center gap-4'>
        {navItemsData.map(({ name, href }) => (
            <Link key={name} href={href} className={cn(pathname === href && 'text-primary font-semibold')}>
                {name}
            </Link>
        ))}
    </nav>
  )
}

export default NavItems