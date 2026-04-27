import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Services from "@/components/Services";
import EmergencyCare from "@/components/EmergencyCare";
import Testimonials from "@/components/Testimonials";
import MeetTheTeam from "@/components/MeetTheTeam";
import NewPatients from "@/components/NewPatients";
import Insurance from "@/components/Insurance";
import LocationHours from "@/components/LocationHours";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <WhyChooseUs />
        <Services />
        <EmergencyCare />
        <Testimonials />
        <MeetTheTeam />
        <NewPatients />
        <Insurance />
        <LocationHours />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
