import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Contact from '@/components/sections/Contact';
import FAQ from '@/components/sections/FAQ';
import Hero from '@/components/sections/Hero';
import InfraPartners from '@/components/sections/InfraPartners';
import Process from '@/components/sections/Process';
import Technologies from '@/components/sections/Technologies';
import WhatWeBuild from '@/components/sections/WhatWeBuild';
import WhyUs from '@/components/sections/WhyUs';

export const metadata: Metadata = {
  title: 'Labs Liva — Elite Software Engineering',
  description:
    'World-class websites, web apps, and software built to your budget. No minimums, no hidden fees. Tell us what you need — we build it.',
  alternates: { canonical: '/' },
};

const Home = () => {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <WhatWeBuild />
        <InfraPartners />
        <Technologies />
        <Process />
        <WhyUs />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Home;
