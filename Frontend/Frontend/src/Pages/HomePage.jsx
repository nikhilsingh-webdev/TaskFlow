import Navbar from "../Component/HomePageComponent/Navbar";
import Hero from "../Component/HomePageComponent/Hero";
import Stats from "../Component/HomePageComponent/Stats";
import Features from "../Component/HomePageComponent/Features";
import HowItWorks from "../Component/HomePageComponent/HowItWorks";
import Showcase from "../Component/HomePageComponent/Showcase";
import FAQ from "../Component/HomePageComponent/FAQ";
import CTA from "../Component/HomePageComponent/CTA";
import Footer from "../Component/HomePageComponent/Footer";
import UseCases from "../Component/HomePageComponent/UseCases";

export default function () {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <Showcase />
        <UseCases />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
