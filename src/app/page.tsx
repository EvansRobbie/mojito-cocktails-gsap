import AboutUs from '@/components/about-us';
import Cocktails from '@/components/cocktails';
import Hero from '@/components/hero';

export default function Home() {
  return (
    <div className=''>
      <Hero />
      <Cocktails />
      <AboutUs />
    </div>
  );
}
