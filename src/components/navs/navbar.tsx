'use client';
import { navLinks } from '@/_data/data';
import Image from 'next/image';
import Link from 'next/link';

import logo from '../../../public/images/logo.png';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Navbar = () => {
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: 'header',
        start: 'bottom top',
      },
    });
    navTween.fromTo(
      'header',
      { backgroundColor: 'transparent' },
      {
        backgroundColor: '#00000050',
        duration: 1,
        ease: 'power1.inOut',
        backgroundFilter: 'blur(10px)',
      },
    );
  }, []);
  return (
    <header className=''>
      <nav className=''>
        <div>
          <Link href='#home' className='flex items-center gap-2'>
            <Image src={logo} alt='Logo' />
            <p>Velvet Pour</p>
          </Link>
          <ul>
            {navLinks.map((link) => (
              <li key={link.title}>
                <Link href={`#${link.id}`}>{link.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
