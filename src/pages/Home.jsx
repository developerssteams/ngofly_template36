import usePageTitle from '../lib/usePageTitle';
import site from '../config/site';
import Hero from '../sections/home/Hero';
import FeaturedCampaigns from '../sections/home/FeaturedCampaigns';
import Gallery from '../sections/home/Gallery';
import HowItWorks from '../sections/home/HowItWorks';
import Stats from '../sections/home/Stats';
import About from '../sections/home/About';
import MonthlyGiving from '../sections/home/MonthlyGiving';
import Testimonials from '../sections/home/Testimonials';
import Membership from '../sections/home/Membership';
import Donors from '../sections/home/Donors';
import Newsletter from '../sections/home/Newsletter';

/** Home page. Change the order of the lines below to move a section up or down. */
export default function Home() {
  usePageTitle(`${site.name} | Donate to verified causes`);

  return (
    <>
      <Hero />
      <FeaturedCampaigns />
      <Gallery />
      <HowItWorks />
      <Stats />
      <About />
      <MonthlyGiving />
      <Testimonials />
      <Membership />
      <Donors />
      <Newsletter />
    </>
  );
}
