import { AboutHero } from '../components/about/AboutHero';
import { AboutIntro } from '../components/about/AboutIntro';
import { AboutDoctor } from '../components/about/AboutDoctor';
import { AboutStory } from '../components/about/AboutStory';
import { AboutServices } from '../components/about/AboutServices';
import { AboutWhy } from '../components/about/AboutWhy';
import { AboutTestimonials } from '../components/about/AboutTestimonials';
import { AboutBlog } from '../components/about/AboutBlog';
import { AboutCTA } from '../components/about/AboutCTA';

export function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutIntro />
      <AboutDoctor />
      <AboutStory />
      <AboutServices />
      <AboutWhy />
      <AboutTestimonials />
      <AboutBlog />
      <AboutCTA />
    </main>
  );
}
