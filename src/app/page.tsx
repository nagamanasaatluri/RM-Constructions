import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceOverview from "@/components/ServiceOverview";
import ComplianceBar from "@/components/ComplianceBar";
import BrochureHub from "@/components/BrochureHub";
import ProjectShowcase from "@/components/ProjectShowcase";
import BlogPreview from "@/components/BlogPreview";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-white">
      <Navbar />
      <Hero />
      <ComplianceBar />
      <ServiceOverview />
      <ProjectShowcase />
      <BrochureHub />
      <BlogPreview />
      <ContactForm />
      <Footer />
    </main>
  );
}
