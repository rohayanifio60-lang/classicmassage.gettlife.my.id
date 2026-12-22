/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { StandardsAndCoverageSection } from './components/StandardsAndCoverageSection';
import { NewsSection } from './components/NewsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ClosingCtaSection } from './components/ClosingCtaSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf9f7] text-[#1a1f1c]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <StandardsAndCoverageSection />
        <NewsSection />
        <TestimonialsSection />
        <ClosingCtaSection />
      </main>
      <Footer />
    </div>
  );
}
