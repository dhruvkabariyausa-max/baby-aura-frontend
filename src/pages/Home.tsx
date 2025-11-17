import { lazy, Suspense } from 'react';
import { Hero } from '../components/Hero';
import { EmotionalPitch } from '../components/EmotionalPitch';
import { StructuredData } from '../components/StructuredData';
import { Header } from '../components/Header';

const Examples = lazy(() => import('../components/Examples').then(m => ({ default: m.Examples })));
const HowItWorks = lazy(() => import('../components/HowItWorks').then(m => ({ default: m.HowItWorks })));
const Features = lazy(() => import('../components/Features').then(m => ({ default: m.Features })));
const Pricing = lazy(() => import('../components/Pricing').then(m => ({ default: m.Pricing })));
const Referral = lazy(() => import('../components/Referral').then(m => ({ default: m.Referral })));
const Testimonials = lazy(() => import('../components/Testimonials').then(m => ({ default: m.Testimonials })));
const GuideSection = lazy(() => import('../components/GuideSection').then(m => ({ default: m.GuideSection })));
const FinalCTA = lazy(() => import('../components/FinalCTA').then(m => ({ default: m.FinalCTA })));
const Footer = lazy(() => import('../components/Footer').then(m => ({ default: m.Footer })));

function LoadingFallback() {
  return <div style={{ minHeight: '200px' }} />;
}

export function HomePage() {
  return (
    <>
      <StructuredData />
      <Header />
      <main style={{ paddingTop: '64px' }}>
        <Hero />
        <EmotionalPitch />
        <Suspense fallback={<LoadingFallback />}>
          <Examples />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <HowItWorks />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Features />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Pricing />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <GuideSection />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <Referral />
        </Suspense>
        <Suspense fallback={<LoadingFallback />}>
          <FinalCTA />
        </Suspense>
      </main>
      <Suspense fallback={<LoadingFallback />}>
        <Footer />
      </Suspense>
    </>
  );
}
