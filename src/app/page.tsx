import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuShowcase from "@/components/MenuShowcase";
import TrainingAcademy from "@/components/TrainingAcademy";
import SurpriseEvents from "@/components/SurpriseEvents";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MenuShowcase />
        <TrainingAcademy />
        <SurpriseEvents />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}