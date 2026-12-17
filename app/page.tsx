import { ConsultationDialog } from '@/components/consultation/ConsultationDialog';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Hero } from '@/sections/Hero';
import { HowItWorks } from '@/sections/HowItWorks';
import { Markets } from '@/sections/Markets';
import { Services } from '@/sections/Services';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <HowItWorks />
        <Markets />
        <Contact />
      </main>
      <SiteFooter />
      <ConsultationDialog />
    </>
  );
}
