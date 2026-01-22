import Head from 'next/head';
import Hero from '../components/sections/Hero';
import BrandPromise from '../components/sections/BrandPromise';
import Services from '../components/sections/Services';
import Craftsmanship from '../components/sections/Craftsmanship';
import Testimonials from '../components/sections/Testimonials';
import CTA from '../components/sections/CTA';

export default function Home() {
  return (
    <>
      <Head>
        <title>KAALA - Culture in Motion | Rwandan Fashion Brand</title>
        <meta name="description" content="Where Rwandan heritage meets modern design. Bold silhouettes, earthy tones, and stories stitched into every piece. Crafted locally. Worn globally." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Hero />
      <BrandPromise />
      <Services />
      <Craftsmanship />
      <Testimonials />
      <CTA />
    </>
  );
}