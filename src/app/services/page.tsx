import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServicesHero from '@/components/services/ServicesHero';
import ServicesList from '@/components/services/ServicesList';
import ServicesProcess from '@/components/services/ServicesProcess';
import ServicesCTA from '@/components/services/ServicesCTA';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Websites, web apps, SaaS platforms, mobile apps, and enterprise systems — built to your budget. Labs Liva delivers world-class software at any price point.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services | Labs Liva',
    description:
      'Websites, web apps, SaaS platforms, mobile apps, and enterprise systems — built to your budget.',
  },
};

const ServicesPage = () => {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <ServicesHero />
        <ServicesList />
        <ServicesProcess />
        <ServicesCTA />
      </main>
      <Footer />
    </>
  );
};

export default ServicesPage;
