import HeroSection from "./HeroSection";
import WhyAI from "./WhyAi";
import Services from "./Services"
import HowItWorks from "./HowWorks"
import AiPartner from "./AiPartner"
import Testimonials from "./Testimonials"
import WhyChooseUs from "./WhyChoose"
import WhatWeOffer from "./WhatWeOffer"
import Expertise from "./Expertise"
import CDATASection from "./CTA"





export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <WhyAI />
      <Services />
      <AiPartner />
      <WhyChooseUs />
      <WhatWeOffer />
      <HowItWorks />
      <Testimonials />
      <Expertise />
      <CDATASection/>
    </main>
  );
}
