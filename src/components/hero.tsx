'use client';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/all';
import Link from 'next/link';
import leftLeaf from '../../public/images/hero-left-leaf.png';
import rightLeaf from '../../public/images/hero-right-leaf.png';
import gsap from 'gsap';

const Hero = () => {
  useGSAP(() => {
    const heroSplit = new SplitText('.title', { type: 'chars, words' });
    const paragraphSplit = new SplitText('.subtitle', { type: 'lines' });

    heroSplit.chars.forEach((char) => char.classList.add('text-gradient'));
    gsap.from(heroSplit.chars, {
      yPercent: 100,
      duration: 1.8,
      ease: 'expo.out',
      stagger: 0.06,
    });

    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.8,
      ease: 'expo.out',
      stagger: 0.06,
      delay: 1,
    });

    gsap
      .timeline({
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          markers: true, // Add this to debug
        },
      })
      .to('.right-leaf', { y: 200 }, 0)
      .to('.left-leaf', { y: -200 }, 0);
  }, []);
  return (
    <>
      <section id='hero' className='noisy'>
        <h1 className='title'>MOJITO</h1>
        <Image src={leftLeaf} className='left-leaf' alt='Left leaf' />
        <Image src={rightLeaf} className='right-leaf' alt='Right leaf' />
        <div className='body'>
          <div className='content'>
            <div className='space-y-5 hidden md:block'>
              <p className=''>Cool. Crisp. Classic</p>
              <p className='subtitle'>
                Sip the Spirit <br /> of Summer
              </p>
            </div>
            <div className='view-cocktails'>
              <p className='subtitle'>
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <Link href={'#cocktails'} className=''>
                View Cocktails
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
