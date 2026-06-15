import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Why from '@/components/Why';
import Courses from '@/components/Courses';
import Simulator from '@/components/Simulator';
import Results from '@/components/Results';
import Quiz from '@/components/Quiz';
import Teacher from '@/components/Teacher';
import Reviews from '@/components/Reviews';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <Why />
      <Courses />
      <Simulator />
      <Results />
      <Quiz />
      <Teacher />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
