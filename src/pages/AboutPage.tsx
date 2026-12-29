import { AboutHero } from '../components/AboutHero';
import { AboutStory } from '../components/AboutStory';
import { AboutServices } from '../components/AboutServices';
import { AboutApproach } from '../components/AboutApproach';
import { AboutTeam } from '../components/AboutTeam';
import { AboutGallery } from '../components/AboutGallery';
import { AboutCTA } from '../components/AboutCTA';

export function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <AboutServices />
      <AboutApproach />
      <AboutTeam />
      <AboutGallery />
      <AboutCTA />
    </main>
  );
}
