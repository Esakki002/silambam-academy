import { HeroSequence } from '@/components/sections/HeroSequence';
import { HomeIntro } from '@/components/sections/HomeIntro';
import { KeyFacts } from '@/components/sections/KeyFacts';
import { WeaponsPreview } from '@/components/sections/WeaponsPreview';
import { CoachPreview } from '@/components/sections/CoachPreview';
import { EventsGalleryPreview } from '@/components/sections/EventsGalleryPreview';
import { AdmissionCta } from '@/components/sections/AdmissionCta';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Scroll Sequence */}
      <HeroSequence />

      {/* 2. Short Intro: Academy description and motto */}
      <HomeIntro />

      {/* 3. Four key facts in one quiet row */}
      <KeyFacts />

      {/* 4. Weapons preview */}
      <WeaponsPreview />

      {/* 5. Meet the Chief Coach */}
      <CoachPreview />

      {/* 6. Upcoming events (latest 3) and gallery photos */}
      <EventsGalleryPreview />

      {/* 7. Admission call-to-action */}
      <AdmissionCta />
    </>
  );
}

