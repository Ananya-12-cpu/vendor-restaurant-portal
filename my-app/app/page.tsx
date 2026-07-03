import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryGrid from "./components/CategoryGrid";
import HowItWorks from "./components/HowItWorks";
import WhyChooseUs from "./components/WhyChooseUs";
import VendorCTA from "./components/VendorCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <CategoryGrid />
        <HowItWorks />
        <WhyChooseUs />
        <VendorCTA />
      </main>
      <Footer />
    </div>
  );
}
