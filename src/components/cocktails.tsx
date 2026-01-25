'use client';
import { cocktailLists, mockTailLists } from '@/_data/data';
import Image from 'next/image';
import leftLeaf from '../../public/images/cocktail-left-leaf.png';
import rightLeaf from '../../public/images/cocktail-right-leaf.png';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Cocktails = () => {
  useGSAP(() => {
    const parallaxTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#cocktails',
        start: 'top 30%',
        end: 'bottom 80%',
        scrub: true,
      },
    });
    parallaxTimeline
      .from('#c-left-leaf', {
        x: -100,
        y: 100,
      })
      .from('#c-right-leaf', {
        x: 100,
        y: 100,
      });
  }, []);
  return (
    <section id='cocktails' className='noisy'>
      <Image src={leftLeaf} alt='Left leaf' id='c-left-leaf' />
      <Image src={rightLeaf} alt='Right leaf' id='c-right-leaf' />
      <div className='list'>
        <div className='popular'>
          <h2 className=''>Most popular cocktails </h2>
          <ul>
            {cocktailLists.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className='me-28'>
                  <h3>{name}</h3>
                  <p>
                    {country} | {detail}
                  </p>
                </div>
                <p className='price'>- {price}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className='popular'>
          <h2 className=''>Most loved mocktails </h2>
          <ul>
            {mockTailLists.map(({ name, country, detail, price }) => (
              <li key={name}>
                <div className='md:me-28'>
                  <h3>{name}</h3>
                  <p>
                    {country} | {detail}
                  </p>
                </div>
                <p className='price'>- {price}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Cocktails;
