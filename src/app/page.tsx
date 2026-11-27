import {
  AboutIntroSection,
  FeaturedProjectsSection,
  FinalCTASection,
  HeroSection,
  IndustriesSection,
  KibrooShowcaseSection,
  ProcessSection,
  ServicesSection,
  TestimonialsSection,
  TractionSection,
  WhyObimizSection,
} from '@/features/home';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TractionSection />
      <AboutIntroSection />
      <ServicesSection />
      <FeaturedProjectsSection />
      <KibrooShowcaseSection />
      <IndustriesSection />
      <WhyObimizSection />
      <ProcessSection />
      <TestimonialsSection />
      <FinalCTASection />
    </>
  );
}
