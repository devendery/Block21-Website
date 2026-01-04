import type { Metadata } from 'next';
import HeroSection from '@/components/homepage/HeroSection';
import FeatureCards from '@/components/homepage/FeatureCards';
import TrustSection from '@/components/homepage/TrustSection';
import CTASection from '@/components/homepage/CTASection';

export const metadata: Metadata = { 
  title: 'Block21 - Time Value', 
  description: 'No ICO. No Pre-Sale. Just 2.1M fixed supply and complete transparency. The digital asset built on Bitcoin philosophy and Polygon efficiency.', 
}; 

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent">
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative pt-20 pb-20 px-4 overflow-hidden">
          {/* Background removed to show global 3D background */}
          <HeroSection />
        </section>

        <FeatureCards />
        {/* Removed TokenomicsPreview and ICOSection to focus on No-ICO message */}
        
        <TrustSection />
        <CTASection />
      </main>

    </div>
  );
}
