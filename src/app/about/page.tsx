import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AboutHero from '@/components/about/AboutHero';
import AboutMission from '@/components/about/AboutMission';
import AboutValues from '@/components/about/AboutValues';
import AboutCTA from '@/components/about/AboutCTA';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Labs Liva is a new-generation software engineering firm. We build world-class software for any budget — no compromises on quality.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About | Labs Liva',
    description: 'We build world-class software for any budget — no compromises on quality.',
  },
};

const AboutPage = () => {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <AboutHero />
        <AboutMission />
        <AboutValues />
        <AboutCTA />
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
